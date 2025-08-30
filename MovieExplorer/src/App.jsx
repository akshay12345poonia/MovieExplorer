import React, { useState, useEffect, useCallback } from 'react';
import { Search, Film, Calendar, Tag, ArrowUp, Clock } from 'lucide-react';
import MovieCard from './components/MovieCard';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import CategoryTabs from './components/CategoryTabs';
import LoadingSpinner from './components/LoadingSpinner';
import BackToTop from './components/BackToTop';
import { searchMovies } from './utils/api';
import { useDebounce } from './hooks/useDebounce';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import { MyFilter } from './utils/helpers';

const POPULAR_SEARCHES = ['Now Playing', 'Popular', 'Top Rated', 'Upcoming', 'action'];
function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('batman');
  const [filters, setFilters] = useState({ year: '', genre: '' });
  const [recentSearches, setRecentSearches] = useState([]);
  const [showRecentSearches, setShowRecentSearches] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const saveRecentSearch = useCallback((query) => {
    if (!query.trim()) return;
    setRecentSearches(prev => {
      const updated =[query, ...prev.filter(s => s !== query)].slice(0, 5);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const fetchMovies = useCallback(async (query, page = 1, reset = false) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const response = await searchMovies(query, page);    
      if (response.Response === "False") {
        if (reset) {
          setMovies([]);
        }
        setError(response.Error || "No movies found");
        setHasMore(false);
        return;
      }
      const newMovies = response.Search || [];
      const totalResults = parseInt(response.totalResults);
      const totalPages = Math.ceil(totalResults / 10);
      if (reset) {
        setMovies(newMovies);
      } else {
        setMovies(prev => [...prev, ...newMovies]);
      }
      setHasMore(page < totalPages);      
      if (reset) {
        saveRecentSearch(query);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please try again.");
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  }, [saveRecentSearch]);
  useEffect(() => {
    if (debouncedSearchQuery) {
      setCurrentPage(1);
      fetchMovies(debouncedSearchQuery, 1, true);
    } else if (selectedCategory) {
      setCurrentPage(1);
      fetchMovies(selectedCategory, 1, true);
    }
  }, [debouncedSearchQuery, selectedCategory, fetchMovies]);
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      const query = debouncedSearchQuery || selectedCategory;
      fetchMovies(query, nextPage, false);
    }
  }, [loading, hasMore, currentPage, debouncedSearchQuery, selectedCategory, fetchMovies]);

  useInfiniteScroll(loadMore);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    if (query) {
      setSelectedCategory('');
    }
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    setSelectedCategory('');
    setShowRecentSearches(false);
  };
  const filteredMovies = MyFilter(movies, filters);

  useEffect(() => {
    fetchMovies('batman', 1, true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-gray-900/80 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Film className="h-8 w-8 text-purple-400" />
              <h1 className="text-2xl font-bold text-white">Movie Explorer</h1>
            </div>
            <div className="text-sm text-gray-400">
              ❤️Akshay Poonia
            </div>
          </div>
        </div>
      </header>

    
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    
        <div className="mb-8 space-y-6">
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowRecentSearches(true)}
            onBlur={() => setTimeout(() => setShowRecentSearches(false), 200)}
            recentSearches={recentSearches}
            showRecentSearches={showRecentSearches}
            onRecentSearchClick={handleRecentSearchClick}
          />
          
          <CategoryTabs
            categories={POPULAR_SEARCHES}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            disabled={!!searchQuery}
          />
          
          <FilterBar
            filters={filters}
            onFiltersChange={setFilters}
          />
        </div>

        {error && !loading ? (
          <div className="text-center py-12">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-400 text-lg">{error}</p>
              <button
                onClick={() => {
                  setError(null);
                  const query = searchQuery || selectedCategory;
                  if (query) fetchMovies(query, 1, true);
                }}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <>
            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredMovies.map((movie, index) => (
                  <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
                ))}
              </div>
            ) : !loading && (
              <div className="text-center py-12">
                <Film className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No movies found</p>
                <p className="text-gray-500 text-sm mt-2">Try a different search term or category</p>
              </div>
            )}

            {loading && (
              <div className="flex justify-center py-8">
                <LoadingSpinner />
              </div>
            )}

            {!hasMore && movies.length > 0 && (
              <div className="text-center py-8">
                <p className="text-gray-400">You've reached the end of results</p>
              </div>
            )}
          </>
        )}
      </main>

      <BackToTop />
    </div>
  )
}

export default App