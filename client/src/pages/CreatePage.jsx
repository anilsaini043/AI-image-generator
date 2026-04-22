import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { generateImage, saveImage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function CreatePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState(null);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const generateMutation = useMutation({
    mutationFn: async ({ prompt }) => {
      setStatusMessage('⏳ First generation may take 15-20 seconds (model is loading)...');
      const result = await generateImage({ prompt });
      return result;
    },
    onSuccess: (data) => {
      setGeneratedImage(data.imageUrl);
      setError('');
      setStatusMessage('');
    },
    onError: (err) => {
      setError('Failed to generate image: ' + err.message);
      setStatusMessage('');
    }
  });

  const saveMutation = useMutation({
    mutationFn: saveImage,
    onSuccess: () => {
      navigate('/');
    },
    onError: () => {
      setError('Failed to save image. Please try again.');
    }
  });

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }
    
    if (prompt.trim().length < 5) {
      setError('Please provide a more detailed prompt (at least 5 characters)');
      return;
    }
    
    setError('');
    setGeneratedImage(null);
    generateMutation.mutate({ prompt });
  };

  const handleSave = async () => {
    if (!generatedImage) return;
    saveMutation.mutate({
      title: title || prompt.slice(0, 50),
      prompt,
      imageUrl: generatedImage
    });
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
        🎨 Create New Image
      </h1>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2 text-red-600">
          <span>⚠️</span>
          <div>
            <strong>Error:</strong> {error}
            <p className="text-sm mt-1">Tip: Try a different prompt or wait a few seconds before trying again.</p>
          </div>
        </div>
      )}

      {statusMessage && (
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-blue-600">
          <div className="flex items-center gap-2">
            <div className="animate-spin">⏳</div>
            <span>{statusMessage}</span>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Prompt * 
                <span className="text-xs text-gray-500 ml-2">(be descriptive for better results)</span>
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: a beautiful sunset over mountains with a lake reflecting orange sky, highly detailed, realistic"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                rows="4"
                required
              />
              <p className="text-xs text-gray-400 mt-1">
                {prompt.length}/500 characters
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Title (Optional)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your image a title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              disabled={generateMutation.isPending}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {generateMutation.isPending ? (
                <>
                  <LoadingSpinner size="small" />
                  Generating... (up to 30 seconds)
                </>
              ) : (
                <>
                  <span>✨</span>
                  Generate Image
                </>
              )}
            </button>
          </form>
        </div>

        {/* Preview Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Preview</h2>
          
          {generatedImage ? (
            <div className="space-y-4">
              <img
                src={generatedImage}
                alt="Generated"
                className="w-full rounded-lg shadow-md"
              />
              <button
                onClick={handleSave}
                disabled={saveMutation.isPending}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {saveMutation.isPending ? (
                  <>
                    <LoadingSpinner size="small" />
                    Saving...
                  </>
                ) : (
                  <>
                    <span>💾</span>
                    Post to Gallery
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-gray-100 rounded-lg h-64 flex flex-col items-center justify-center text-gray-400">
              <span className="text-4xl mb-2">🖼️</span>
              <p>Generated image will appear here</p>
              <p className="text-xs mt-2">First generation may take 15-20 seconds</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}