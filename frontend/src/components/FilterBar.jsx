// Filter bar component for duration and intensity
export default function FilterBar({ onDurationChange, onIntensityChange, selectedDuration, selectedIntensity }) {
  const durations = [20, 30, 40];
  const intensities = ['Easy', 'Medium', 'Hard'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Duration Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Duration (minutes)</label>
          <div className="flex gap-2">
            {durations.map((duration) => (
              <button
                key={duration}
                onClick={() => onDurationChange(selectedDuration === duration ? null : duration)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  selectedDuration === duration
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {duration}
              </button>
            ))}
            {selectedDuration && (
              <button
                onClick={() => onDurationChange(null)}
                className="px-4 py-2 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Intensity Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Intensity</label>
          <select
            value={selectedIntensity || ''}
            onChange={(e) => onIntensityChange(e.target.value || null)}
            className="input"
          >
            <option value="">All Intensities</option>
            {intensities.map((intensity) => (
              <option key={intensity} value={intensity}>
                {intensity}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
