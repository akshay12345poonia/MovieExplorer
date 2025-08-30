import React from 'react';
import { Calendar, Tag, X } from 'lucide-react';

const FilterBar = ({ filters, onFiltersChange }) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);
  
  const genres = [
    'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime',
    'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror',
    'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Sport', 'Thriller', 'War', 'Western'
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value === prev[key] ? '' : value
    }));
  };

  const clearFilters = () => {
    onFiltersChange({ year: '', genre: '' });
  };

  const hasActiveFilters = filters.year || filters.genre;

  return (
    <div className="flex flex-wrap gap-4 items-center justify-center">
      <div className="relative">
        <select
          value={filters.year}
          onChange={(e) => handleFilterChange('year', e.target.value)}
          className="appearance-none bg-gray-800/50 backdrop-blur-sm border border-gray-600 rounded-lg px-4 py-2 pr-8 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        >
          <option value="">All Years</option>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <Calendar className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
      </div>

      <div className="relative">
        <select
          value={filters.genre}
          onChange={(e) => handleFilterChange('genre', e.target.value)}
          className="appearance-none bg-gray-800/50 backdrop-blur-sm border border-gray-600 rounded-lg px-4 py-2 pr-8 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        >
          <option value="">All Genres</option>
          {genres.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
        <Tag className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex items-center space-x-2 px-3 py-2 bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
        >
          <X className="h-4 w-4" />
          <span className="text-sm">Clear</span>
        </button>
      )}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {filters.year && (
            <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full text-sm">
              {filters.year}
            </span>
          )}
          {filters.genre && (
            <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 text-blue-300 rounded-full text-sm">
              {filters.genre}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default FilterBar;