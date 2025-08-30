import React, { useState } from 'react';
import { Calendar, Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)
  const handleImageLoad = () => {
    setImageLoaded(true);
  };
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20">
      
      <div className="aspect-[2/3] relative overflow-hidden bg-gray-700">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse" />
        )}
        
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-700">
            <div className="text-center text-gray-400">
              <Star className="h-12 w-12 mx-auto mb-2" />
              <p className="text-sm">No Image</p>
            </div>
          </div>
        ) : (
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : ''}
            alt={movie.Title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        )}
        

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {movie.Type && (
          <div className="absolute top-2 right-2 px-2 py-1 bg-purple-500/90 backdrop-blur-sm rounded-full text-xs font-medium text-white capitalize">
            {movie.Type}
          </div>
        )}
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 group-hover:text-purple-300 transition-colors">
          {movie.Title}
        </h3>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center space-x-1">
            <Calendar className="h-3 w-3" />
            <span>{movie.Year}</span>
          </div>
          
          {movie.imdbRating && movie.imdbRating !== 'N/A' && (
            <div className="flex items-center space-x-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{movie.imdbRating}</span>
            </div>
          )}
        </div>
      </div>
      <div className="absolute inset-0 rounded-xl ring-2 ring-purple-500/0 group-hover:ring-purple-500/50 transition-all duration-300 pointer-events-none" />
    </div>
  )
}

export default MovieCard