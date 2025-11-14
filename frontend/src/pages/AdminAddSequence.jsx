import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../api/axios";

export default function AdminAddSequence() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    intensity: "Medium",
    asanas: [{ name: "", description: "", duration: 60 }],
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [totalDuration, setTotalDuration] = useState(0);

  // If editing, load existing sequence
  useEffect(() => {
    const loadSequence = async () => {
      if (!id) return;
      setIsEdit(true);
      setLoading(true);
      try {
        const res = await axiosInstance.get(`/sequences/${id}`);
        const seq = res.data.data;
        setFormData({
          name: seq.name || "",
          description: seq.description || "",
          intensity: seq.intensity || "Medium",
          asanas:
            seq.asanas && seq.asanas.length
              ? seq.asanas.map((a) => ({
                  name: a.name || "",
                  description: a.description || "",
                  duration: a.duration || 60,
                }))
              : [{ name: "", description: "", duration: 60 }],
        });
        calculateTotalDuration(seq.asanas || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load sequence for editing"
        );
      } finally {
        setLoading(false);
      }
    };

    loadSequence();
  }, [id]);

  // Calculate total duration whenever asanas change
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
    setError("");
  };

  const handleAsanaChange = (index, field, value) => {
    const updatedAsanas = [...formData.asanas];
    updatedAsanas[index] = {
      ...updatedAsanas[index],
      [field]: field === "duration" ? parseInt(value) || 0 : value,
    };
    setFormData((prev) => ({ ...prev, asanas: updatedAsanas }));
    calculateTotalDuration(updatedAsanas);
    setError("");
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
    setLoading(true);
    setError("");

    // Validation
    if (!formData.name.trim()) {
      setError("Sequence name is required");
      setLoading(false);
      return;
    }

    if (formData.asanas.some((a) => !a.name.trim())) {
      setError("All asanas must have a name");
      setLoading(false);
      return;
    }

    try {
      // Prepare payload
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        intensity: formData.intensity,
        asanas: formData.asanas.map((a) => ({
          name: a.name.trim(),
          description: a.description.trim(),
          duration: a.duration,
        })),
      };

      if (isEdit && id) {
        // Update existing
        const response = await axiosInstance.put(`/sequences/${id}`, payload);
        navigate(`/sequence/${response.data.data._id}`);
      } else {
        // Create new
        const response = await axiosInstance.post("/sequences", payload);
        navigate(`/sequence/${response.data.data._id}`);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (isEdit ? "Failed to update sequence" : "Failed to create sequence")
      );
    } finally {
      setLoading(false);
    }
  };

  const formatTotalDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          {isEdit ? "Edit Sequence" : "Create New Sequence"}
        </h1>
        <p className="text-gray-600 mb-8">
          {isEdit
            ? "Edit and update the sequence details"
            : "Add a new yoga sequence with multiple asanas"}
        </p>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Sequence Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Sequence Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sequence Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleSequenceChange}
                  placeholder="e.g., Morning Flow"
                  className="input"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleSequenceChange}
                  placeholder="Describe the sequence and its benefits..."
                  rows="3"
                  className="input"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Intensity Level *
                </label>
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
              </div>

              {/* Total Duration Display */}
              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-purple-900">
                  Total Duration:{" "}
                  <span className="text-2xl text-purple-600">
                    {formatTotalDuration(totalDuration)}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Asanas */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Asanas</h2>

            <div className="space-y-4">
              {formData.asanas.map((asana, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-5 border-2 border-gray-200"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Asana {index + 1}
                    </h3>
                    {formData.asanas.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeAsana(index)}
                        className="text-red-600 hover:text-red-700 font-semibold"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Asana Name *
                      </label>
                      <input
                        type="text"
                        value={asana.name}
                        onChange={(e) =>
                          handleAsanaChange(index, "name", e.target.value)
                        }
                        placeholder="e.g., Tadasana"
                        className="input"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Duration (seconds) *
                      </label>
                      <input
                        type="number"
                        value={asana.duration}
                        onChange={(e) =>
                          handleAsanaChange(index, "duration", e.target.value)
                        }
                        min="1"
                        className="input"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        value={asana.description}
                        onChange={(e) =>
                          handleAsanaChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Describe the asana and benefits..."
                        rows="2"
                        className="input"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addAsana}
              className="mt-4 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-semibold hover:bg-purple-200 transition"
            >
              + Add Another Asana
            </button>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? isEdit
                  ? "Updating..."
                  : "Creating..."
                : isEdit
                ? "Update Sequence"
                : "Create Sequence"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/sequences")}
              className="flex-1 btn-outline"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
