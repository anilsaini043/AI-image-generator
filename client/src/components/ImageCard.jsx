import { useState } from 'react';
import { Download, Calendar } from 'lucide-react';

export default function ImageCard({ image }) {
  const [loaded, setLoaded] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.imageUrl;
    link.download = `${image.title}.png`;
    link.click();
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="relative bg-gray-100">
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-pulse bg-gray-200 w-full h-64 rounded"></div>
          </div>
        )}
        <img
          src={image.imageUrl}
          alt={image.title}
          className="w-full h-auto object-cover"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0 }}
        />
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{image.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{image.prompt}</p>
        
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            <span>{new Date(image.createdAt).toLocaleDateString()}</span>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1 text-purple-600 hover:text-purple-700 transition"
          >
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}