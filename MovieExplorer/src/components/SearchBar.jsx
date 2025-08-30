import React from 'react';
import { Search, Clock } from 'lucide-react';

const SearchBar = ({ 
  value, 
  onChange, 
  onFocus, 
  onBlur, 
  recentSearches, 
  showRecentSearches, 
  onRecentSearchClick }) => {
  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
          placeholder="Search for movies..."
          className="w-full pl-12 pr-4 py-4 bg-gray-800/50 backdrop-blur-sm border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
        />
      </div>

      {showRecentSearches && recentSearches.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-gray-800/95 backdrop-blur-sm border border-gray-600 rounded-xl shadow-2xl z-10">
          <div className="p-3 border-b border-gray-700">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <Clock className="h-4 w-4" />
              <span>Recent Searches</span>
            </div>
          </div>
          <div className="py-2">
            {recentSearches.map((search, index) => (
              <button
                key={index}
                onClick={() => onRecentSearchClick(search)}
                className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700/50 hover:text-white transition-colors capitalize"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}



export default SearchBar