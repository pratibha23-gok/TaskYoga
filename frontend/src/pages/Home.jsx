import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import SequenceCard from "../components/SequenceCard";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [sequences, setSequences] = useState([]);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isHorizontal, setIsHorizontal] = useState(true);

  // Fetch sequences when duration is selected
  useEffect(() => {
    if (selectedDuration) {
      fetchSequences();
    }
  }, [selectedDuration]);

  const fetchSequences = async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      params.append("duration", selectedDuration);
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

  // Group sequences by intensity
  const groupedByIntensity = {
    Easy: sequences.filter((s) => s.intensity === "Easy"),
    Medium: sequences.filter((s) => s.intensity === "Medium"),
    Hard: sequences.filter((s) => s.intensity === "Hard"),
  };

  const handleEdit = (sequence) => {
    navigate(`/admin/sequences/${sequence._id}/edit`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this sequence?"))
      return;
    try {
      await axiosInstance.delete(`/sequences/${id}`);
      setSequences(sequences.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Delete error", err);
      setError(err.response?.data?.message || "Failed to delete sequence");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Daily Yoga Practice
          </h1>
          <p className="text-xl text-gray-600">
            Select a duration to find your perfect sequence
          </p>
        </div>

        {/* Duration Selector and Action Buttons */}
        <div className="flex gap-4 justify-between mb-12 flex-wrap items-center">
          {/* Duration Buttons - Left Side */}
          <div className="flex gap-4 flex-wrap">
            {[20, 30, 40].map((duration) => (
              <button
                key={duration}
                onClick={() =>
                  setSelectedDuration(
                    selectedDuration === duration ? null : duration
                  )
                }
                className={`px-8 py-3 rounded-lg font-semibold transition ${
                  selectedDuration === duration
                    ? "bg-purple-600 text-white shadow-lg"
                    : "bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50"
                }`}
              >
                {duration} min
              </button>
            ))}
          </div>

          {/* Refresh and View All Buttons - Right Side */}
          <div className="flex gap-4">
            <button
              onClick={() => {
                setSelectedDuration(null);
                setSequences([]);
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              🔄 Refresh
            </button>
            <a
              href="/sequences"
              className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition text-center"
            >
              📋 All Sequences
            </a>
          </div>
        </div>

        {/* Content */}
        {!selectedDuration ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              Click a duration button above to get started.
            </p>
          </div>
        ) : loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-gray-500 text-lg">Loading sequences...</div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700">
            {error}
          </div>
        ) : sequences.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Column: Easy */}
            <div>
              <h2 className="text-2xl font-bold text-green-700 mb-4">
                🌱 Easy
              </h2>
              {groupedByIntensity.Easy && groupedByIntensity.Easy[0] ? (
                <SequenceCard
                  key={groupedByIntensity.Easy[0]._id}
                  sequence={groupedByIntensity.Easy[0]}
                  onEdit={isAdmin ? handleEdit : null}
                  onDelete={isAdmin ? handleDelete : null}
                />
              ) : (
                <div className="p-6 bg-white rounded-lg shadow-sm text-center text-gray-500 h-full flex items-center justify-center">
                  No Easy sequence
                </div>
              )}
            </div>

            {/* Column: Medium */}
            <div>
              <h2 className="text-2xl font-bold text-yellow-700 mb-4">
                ⚡ Medium
              </h2>
              {groupedByIntensity.Medium && groupedByIntensity.Medium[0] ? (
                <SequenceCard
                  key={groupedByIntensity.Medium[0]._id}
                  sequence={groupedByIntensity.Medium[0]}
                  onEdit={isAdmin ? handleEdit : null}
                  onDelete={isAdmin ? handleDelete : null}
                />
              ) : (
                <div className="p-6 bg-white rounded-lg shadow-sm text-center text-gray-500 h-full flex items-center justify-center">
                  No Medium sequence
                </div>
              )}
            </div>

            {/* Column: Hard */}
            <div>
              <h2 className="text-2xl font-bold text-red-700 mb-4">🔥 Hard</h2>
              {groupedByIntensity.Hard && groupedByIntensity.Hard[0] ? (
                <SequenceCard
                  key={groupedByIntensity.Hard[0]._id}
                  sequence={groupedByIntensity.Hard[0]}
                  onEdit={isAdmin ? handleEdit : null}
                  onDelete={isAdmin ? handleDelete : null}
                />
              ) : (
                <div className="p-6 bg-white rounded-lg shadow-sm text-center text-gray-500 h-full flex items-center justify-center">
                  No Hard sequence
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              No sequences found for {selectedDuration} minutes.
            </p>
            <button
              onClick={() => setSelectedDuration(null)}
              className="btn-secondary"
            >
              Try Another Duration
            </button>
          </div>
        )}

        {/* Info Card */}
        <div className="mt-20 bg-white rounded-lg shadow-md p-8 text-center border-t-4 border-purple-600">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Ready to Practice?
          </h3>
          <p className="text-gray-600 mb-4">
            Select any sequence to see detailed instructions for each asana.
          </p>
          {!user && (
            <p className="text-gray-600">
              <a
                href="/login"
                className="text-purple-600 font-semibold hover:underline"
              >
                Login or register
              </a>{" "}
              to track your progress.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
