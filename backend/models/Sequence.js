import mongoose from 'mongoose';

const asanaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  duration: {
    type: Number,
    required: true, // in seconds
  },
});

const sequenceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a sequence name'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    duration: {
      type: Number,
      default: 0, // in seconds, auto-calculated
    },
    intensity: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: [true, 'Please provide intensity level'],
    },
    asanas: [asanaSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Calculate duration from asanas before save
sequenceSchema.pre('save', function (next) {
  if (this.asanas && this.asanas.length > 0) {
    this.duration = this.asanas.reduce((total, asana) => total + (asana.duration || 0), 0);
  }
  next();
});

// Also recalculate duration on findOneAndUpdate
sequenceSchema.pre('findOneAndUpdate', async function (next) {
  const update = this.getUpdate();
  if (update.asanas && update.asanas.length > 0) {
    update.duration = update.asanas.reduce((total, asana) => total + (asana.duration || 0), 0);
  }
  next();
});

export default mongoose.model('Sequence', sequenceSchema);
