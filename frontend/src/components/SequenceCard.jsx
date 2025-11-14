import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Reusable component to display sequence card
export default function SequenceCard({ sequence, onEdit, onDelete }) {
  const { isAdmin } = useAuth();

  // Calculate total duration by summing all asana durations and round to nearest 5 minutes
  const calculateTotalDuration = () => {
    if (!sequence.asanas || sequence.asanas.length === 0) {
      return Math.round(sequence.duration / 60 / 5) * 5; // Fallback to sequence duration
    }
    const totalSeconds = sequence.asanas.reduce(
      (sum, asana) => sum + (asana.duration || 0),
      0
    );
    const totalMinutes = totalSeconds / 60;
    return Math.round(totalMinutes / 5) * 5; // Round to nearest 5 minutes
  };

  const minutes = calculateTotalDuration();

  // Format date to readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Get intensity color
  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case "Easy":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="card flex flex-col">
      <Link to={`/sequence/${sequence._id}`} className="block cursor-pointer flex-1 flex flex-col">
        <div className="flex flex-col flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-bold text-gray-900 flex-1">
              {sequence.name}
            </h3>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full ${getIntensityColor(
                sequence.intensity
              )}`}
            >
              {sequence.intensity}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
            {sequence.description || "No description provided"}
          </p>

          {/* Meta Info */}
          <div className="flex justify-between items-center text-xs text-gray-500 border-t pt-3 mb-4">
            <span>⏱️ {minutes} minutes</span>
            <span>📅 {formatDate(sequence.createdAt)}</span>
            <span>👤 {sequence.createdBy?.name || "Unknown"}</span>
          </div>

          {/* CTA */}
          <div className="text-purple-600 font-semibold text-sm hover:text-purple-700">
            View Details →
          </div>
        </div>
      </Link>

      {isAdmin && (
        <div className="p-3 border-t flex gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onEdit && onEdit(sequence);
            }}
            className="btn-outline"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onDelete && onDelete(sequence._id);
            }}
            className="text-red-600 font-semibold"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
