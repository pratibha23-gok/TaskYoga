import Sequence from "../models/Sequence.js";

// @desc    Get all sequences with optional filters
// @route   GET /api/sequences
// @access  Public
// @query   duration (20|30|40 in minutes), intensity (Easy|Medium|Hard)
export const getSequences = async (req, res) => {
  try {
    const { duration, intensity } = req.query;
    let filter = {};

    // Filter by duration (in minutes, convert to seconds with tolerance)
    if (duration) {
      const durationInSeconds = parseInt(duration) * 60;
      const tolerance = 60; // +/- 60 seconds per minute, so ±60s total
      filter.duration = {
        $gte: durationInSeconds - tolerance,
        $lte: durationInSeconds + tolerance,
      };
    }

    // Filter by intensity
    if (intensity) {
      filter.intensity = intensity;
    }

    const sequences = await Sequence.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    // Map sequences to include server-calculated duration in minutes (rounded up)
    const sequencesWithDuration = sequences.map((seq) => {
      const s = seq.toObject ? seq.toObject() : { ...seq };

      // Sum asana durations (seconds). Fallback to seq.duration if no asanas.
      let totalSeconds = 0;
      if (Array.isArray(s.asanas) && s.asanas.length > 0) {
        totalSeconds = s.asanas.reduce((sum, a) => sum + (a.duration || 0), 0);
      } else if (s.duration) {
        totalSeconds = s.duration; // assume already in seconds
      }

      // Round up to nearest minute
      s.durationMinutes = Math.ceil((totalSeconds || 0) / 60);

      return s;
    });

    res.status(200).json({
      success: true,
      count: sequencesWithDuration.length,
      data: sequencesWithDuration,
    });
  } catch (error) {
    console.error("GetSequences error:", error);
    res.status(500).json({ message: "Server error fetching sequences" });
  }
};

// @desc    Get single sequence by ID
// @route   GET /api/sequences/:id
// @access  Public
export const getSequenceById = async (req, res) => {
  try {
    const { id } = req.params;

    const sequence = await Sequence.findById(id).populate(
      "createdBy",
      "name email"
    );

    if (!sequence) {
      return res.status(404).json({ message: "Sequence not found" });
    }

    res.status(200).json({
      success: true,
      data: sequence,
    });
  } catch (error) {
    console.error("GetSequenceById error:", error);
    res.status(500).json({ message: "Server error fetching sequence" });
  }
};

// @desc    Create new sequence (admin only)
// @route   POST /api/sequences
// @access  Private/Admin
export const createSequence = async (req, res) => {
  try {
    const { name, description, intensity, asanas } = req.body;

    // Validation
    if (!name || !intensity || !asanas || asanas.length === 0) {
      return res.status(400).json({
        message: "Please provide name, intensity, and at least one asana",
      });
    }

    // Validate asanas have duration
    if (asanas.some((a) => !a.name || !a.duration)) {
      return res.status(400).json({
        message: "Each asana must have name and duration (in seconds)",
      });
    }

    // Create sequence
    const sequence = await Sequence.create({
      name,
      description,
      intensity,
      asanas,
      createdBy: req.user.id,
    });

    const populatedSequence = await sequence.populate(
      "createdBy",
      "name email"
    );

    res.status(201).json({
      success: true,
      data: populatedSequence,
    });
  } catch (error) {
    console.error("CreateSequence error:", error);
    res.status(500).json({ message: "Server error creating sequence" });
  }
};

// @desc    Update sequence (admin only)
// @route   PUT /api/sequences/:id
// @access  Private/Admin
export const updateSequence = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, intensity, asanas } = req.body;

    // Find sequence
    let sequence = await Sequence.findById(id);
    if (!sequence) {
      return res.status(404).json({ message: "Sequence not found" });
    }

    // Update fields
    if (name) sequence.name = name;
    if (description) sequence.description = description;
    if (intensity) sequence.intensity = intensity;
    if (asanas) sequence.asanas = asanas;

    // Save will trigger pre-save hook to recalculate duration
    sequence = await sequence.save();
    sequence = await sequence.populate("createdBy", "name email");

    res.status(200).json({
      success: true,
      data: sequence,
    });
  } catch (error) {
    console.error("UpdateSequence error:", error);
    res.status(500).json({ message: "Server error updating sequence" });
  }
};

// @desc    Delete sequence (admin only)
// @route   DELETE /api/sequences/:id
// @access  Private/Admin
export const deleteSequence = async (req, res) => {
  try {
    const { id } = req.params;

    const sequence = await Sequence.findByIdAndDelete(id);
    if (!sequence) {
      return res.status(404).json({ message: "Sequence not found" });
    }

    res.status(200).json({
      success: true,
      message: "Sequence deleted",
      data: sequence,
    });
  } catch (error) {
    console.error("DeleteSequence error:", error);
    res.status(500).json({ message: "Server error deleting sequence" });
  }
};

export default {
  getSequences,
  getSequenceById,
  createSequence,
  updateSequence,
  deleteSequence,
};
