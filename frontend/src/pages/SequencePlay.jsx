import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axiosInstance from '../api/axios';
import AsanaList from '../components/AsanaList';

export default function SequencePlay() {
  const { id } = useParams();
  const [sequence, setSequence] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSequence();
  }, [id]);

  const fetchSequence = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axiosInstance.get(`/sequences/${id}`);
      setSequence(response.data.data);
    } catch (err) {
      setError('Failed to fetch sequence details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Convert seconds to mm:ss format
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get intensity color
  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 'Easy':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Hard':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-gray-500 text-lg">Loading sequence...</div>
      </div>
    );
  }

  if (error || !sequence) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
        <div className="container">
          <Link to="/" className="text-purple-600 hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded text-red-700">
            {error || 'Sequence not found'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12">
      <div className="container">
        {/* Navigation */}
        <Link to="/" className="text-purple-600 hover:underline mb-6 inline-block">
          ← Back to Home
        </Link>

        {/* Sequence Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8 border-l-4 border-purple-600">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{sequence.name}</h1>
              <p className="text-gray-600">{sequence.description}</p>
            </div>
            <span className={`text-lg font-bold px-6 py-3 rounded-full border-2 ${getIntensityColor(sequence.intensity)} whitespace-nowrap ml-4`}>
              {sequence.intensity} Level
            </span>
          </div>

          {/* Sequence Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t-2 border-gray-200">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">⏱️ {formatDuration(sequence.duration)}</div>
              <p className="text-gray-600 text-sm mt-1">Total Duration</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-600">🧘 {sequence.asanas?.length || 0}</div>
              <p className="text-gray-600 text-sm mt-1">Asanas</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-700">{sequence.createdBy?.name || 'Unknown'}</div>
              <p className="text-gray-600 text-sm mt-1">Created by</p>
            </div>
          </div>
        </div>

        {/* Asana List */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <AsanaList asanas={sequence.asanas} />
        </div>

        {/* CTA Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg shadow-md p-8 text-center">
          <h3 className="text-2xl font-bold mb-2">Ready to Practice?</h3>
          <p className="mb-4">Follow each asana in sequence and breathe mindfully throughout your practice.</p>
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Start Practice
          </button>
        </div>
      </div>
    </div>
  );
}
