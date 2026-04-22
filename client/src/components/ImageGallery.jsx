import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getImages } from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import ImageCard from './ImageCard';

export default function ImageGallery({ filter }) {
  const [page, setPage] = useState(1);
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['images', page, filter],
    queryFn: () => getImages(page, 10, filter),
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load images" />;
  if (!data?.images?.length) return <EmptyState />;

  return (
    <div>
      {/* Masonry Grid Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {data.images.map((image) => (
          <div key={image._id} className="break-inside-avoid">
            <ImageCard image={image} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-8">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Previous
        </button>
        <span className="px-4 py-2 font-semibold">
          Page {page} of {data.totalPages}
        </span>
        <button
          onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
          disabled={page === data.totalPages}
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

const ErrorMessage = ({ message }) => (
  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600 text-center">
    {message}
  </div>
);

const EmptyState = () => (
  <div className="text-center py-12">
    <p className="text-gray-500">No images yet. Create your first AI image!</p>
  </div>
);