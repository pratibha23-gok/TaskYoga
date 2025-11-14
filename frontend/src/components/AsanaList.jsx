// Component to display list of asanas in a sequence
export default function AsanaList({ asanas }) {
  // Convert seconds to mm:ss format
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-gray-900 mb-4">Asanas</h3>
      {asanas && asanas.length > 0 ? (
        asanas.map((asana, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-5 border-l-4 border-purple-600">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-lg font-bold text-gray-900">{index + 1}. {asana.name}</h4>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                ⏱️ {formatDuration(asana.duration)}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{asana.description || 'No description provided'}</p>

            {/* Image placeholder */}
            <div className="mt-3 bg-gray-200 h-32 rounded-lg flex items-center justify-center text-gray-400">
              <img
                src={`https://source.unsplash.com/featured/?yoga,pose&sig=${index}`}
                alt={asana.name}
                className="w-full h-full object-cover rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center py-6">No asanas in this sequence</p>
      )}
    </div>
  );
}
