import { useState } from 'react';
import ImageGallery from '../components/ImageGallery';
import { Search } from 'lucide-react';

export default function HomePage() {
  const [filter, setFilter] = useState('');
  const [debouncedFilter, setDebouncedFilter] = useState('');

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setFilter(value);
    
    // Debounce filter input
    const timeout = setTimeout(() => setDebouncedFilter(value), 500);
    return () => clearTimeout(timeout);
  };

  return (
    <div>
      <div className="text-center mb-9">
        <h1 className="text-5xl leading-normal py-2 font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI Image Gallery
        </h1>
        <p className="text-gray-600">Explore stunning AI-generated images from our community</p>
      </div>

      {/* Search Filter */}
      <div className="max-w-md mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={filter}
            onChange={handleFilterChange}
            placeholder="Filter images by title or prompt..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      <ImageGallery filter={debouncedFilter} />
    </div>
  );
}