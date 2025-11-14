import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import FilterBar from "../components/FilterBar";
import SequenceCard from "../components/SequenceCard";
import { useAuth } from "../context/AuthContext";

export default function SequenceList() {
  const [sequences, setSequences] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedIntensity, setSelectedIntensity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [formError, setFormError] = useState("");
  const [formLoading, setFormLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    intensity: "Medium",
    asanas: [{ name: "", description: "", duration: 60 }],
  });
  const [totalDuration, setTotalDuration] = useState(0);
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  // Fetch sequences on mount or when filters change
  useEffect(() => {
    fetchSequences();
  }, [selectedDuration, selectedIntensity]);

  const fetchSequences = async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (selectedDuration) params.append("duration", selectedDuration);
      if (selectedIntensity) params.append("intensity", selectedIntensity);

      const response = await axiosInstance.get(
        `/sequences?${params.toString()}`
      );
      setSequences(response.data.data || []);
    } catch (err) {
      setError("Failed to fetch sequences");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalDuration = (asanas) => {
    const total = asanas.reduce(
      (sum, asana) => sum + (parseInt(asana.duration) || 0),
      0
    );
    setTotalDuration(total);
  };

  const handleSequenceChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError("");
  };

  const handleAsanaChange = (index, field, value) => {
    const updatedAsanas = [...formData.asanas];
    updatedAsanas[index] = {
      ...updatedAsanas[index],
      [field]: field === "duration" ? parseInt(value) || 0 : value,
    };
    setFormData((prev) => ({ ...prev, asanas: updatedAsanas }));
    calculateTotalDuration(updatedAsanas);
    setFormError("");
  };

  const addAsana = () => {
    const updatedAsanas = [
      ...formData.asanas,
      { name: "", description: "", duration: 60 },
    ];
    setFormData((prev) => ({ ...prev, asanas: updatedAsanas }));
    calculateTotalDuration(updatedAsanas);
  };

  const removeAsana = (index) => {
    if (formData.asanas.length > 1) {
      const updatedAsanas = formData.asanas.filter((_, i) => i !== index);
      setFormData((prev) => ({ ...prev, asanas: updatedAsanas }));
      calculateTotalDuration(updatedAsanas);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    setFormLoading(true);

    if (!formData.name.trim()) {
      setFormError("Sequence name is required");
      setFormLoading(false);
      return;
    }

    if (formData.asanas.some((a) => !a.name.trim())) {
      setFormError("All asanas must have a name");
      setFormLoading(false);
      return;
    }

    try {
      await axiosInstance.post("/sequences", {
        name: formData.name.trim(),
        description: formData.description.trim(),
        intensity: formData.intensity,
        asanas: formData.asanas.map((a) => ({
          name: a.name.trim(),
          description: a.description.trim(),
          duration: a.duration,
        })),
      });
      // Refresh sequences and reset form
      await fetchSequences();
      setShowAddForm(false);
      setFormData({
        name: "",
        description: "",
        intensity: "Medium",
        asanas: [{ name: "", description: "", duration: 60 }],
      });
      setTotalDuration(0);
    } catch (err) {
      console.error("Create sequence error", err);
      setFormError(
        err.response?.data?.message ||
          "Failed to create sequence (you may need to be an admin)"
      );
    } finally {
      setFormLoading(false);
    }
  };

  const handleDurationChange = (duration) => {
    setSelectedDuration(duration);
  };

  const handleIntensityChange = (intensity) => {
    setSelectedIntensity(intensity);
  };

  const handleEdit = (sequence) => {
    navigate(`/admin/sequences/${sequence._id}/edit`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sequence?"))
      return;
    try {
      await axiosInstance.delete(`/sequences/${id}`);
      await fetchSequences();
    } catch (err) {
      console.error("Delete error", err);
      setError(err.response?.data?.message || "Failed to delete sequence");
    }
  };

  const formatTotalDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <Link
            to="/"
            className="text-purple-600 hover:underline mb-4 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            All Sequences
          </h1>
          <p className="text-gray-600">
            Browse and explore all available yoga sequences
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar
          onDurationChange={handleDurationChange}
          onIntensityChange={handleIntensityChange}
          selectedDuration={selectedDuration}
          selectedIntensity={selectedIntensity}
        />

        {/* Quick Add Sequence (inline, admin only) */}
        {isAdmin && (
          <div className="mt-6 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => setShowAddForm((s) => !s)}
                className="btn-primary"
              >
                {showAddForm ? "Close Add Sequence" : "Add Sequence"}
              </button>
              <div className="text-sm text-gray-600">
                You can add a sequence here. (Admin token required to succeed.)
              </div>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-lg shadow-md p-6 space-y-4"
              >
                {formError && (
                  <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded text-red-700">
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleSequenceChange}
                    className="input"
                    placeholder="Sequence name"
                    required
                  />
                  <select
                    name="intensity"
                    value={formData.intensity}
                    onChange={handleSequenceChange}
                    className="input"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                  <div className="flex items-center gap-2">
                    <div className="text-sm text-gray-600">
                      Total:{" "}
                      <span className="font-semibold text-purple-600">
                        {formatTotalDuration(totalDuration)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleSequenceChange}
                    placeholder="Description (optional)"
                    className="input"
                    rows={2}
                  />
                </div>

                <div className="space-y-3">
                  {formData.asanas.map((asana, idx) => (
                    <div key={idx} className="p-3 border rounded bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium">Asana {idx + 1}</div>
                        {formData.asanas.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeAsana(idx)}
                            className="text-red-600"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <input
                          value={asana.name}
                          onChange={(e) =>
                            handleAsanaChange(idx, "name", e.target.value)
                          }
                          className="input"
                          placeholder="Asana name"
                          required
                        />
                        <input
                          type="number"
                          min={1}
                          value={asana.duration}
                          onChange={(e) =>
                            handleAsanaChange(idx, "duration", e.target.value)
                          }
                          className="input"
                          placeholder="Duration (seconds)"
                          required
                        />
                        <input
                          value={asana.description}
                          onChange={(e) =>
                            handleAsanaChange(
                              idx,
                              "description",
                              e.target.value
                            )
                          }
                          className="input"
                          placeholder="Short description"
                        />
                      </div>
                    </div>
                  ))}
                  <div>
                    <button
                      type="button"
                      onClick={addAsana}
                      className="mt-2 btn-outline"
                    >
                      + Add Asana
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={formLoading}
                    className="btn-primary"
                  >
                    {formLoading ? "Creating..." : "Create Sequence"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-500 text-lg">Loading sequences...</div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700">
            {error}
          </div>
        ) : sequences.length > 0 ? (
          <>
            <p className="text-gray-600 mb-6">
              Found{" "}
              <span className="font-bold text-purple-600">
                {sequences.length}
              </span>{" "}
              sequence{sequences.length !== 1 ? "s" : ""}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sequences.map((sequence) => (
                <SequenceCard
                  key={sequence._id}
                  sequence={sequence}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg mb-4">No sequences found.</p>
            <button
              onClick={() => {
                setSelectedDuration(null);
                setSelectedIntensity(null);
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
