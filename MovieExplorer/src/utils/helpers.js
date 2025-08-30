export const MyFilter = (movies, filters) => {
  if (!movies || movies.length === 0) return [];
  
  const filteredMovies = [];
  
  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];
    let includeMovie = true;
    
    if (filters.year && movie.Year) {
      const movieYear = parseInt(movie.Year);
      const filterYear = parseInt(filters.year);
      if (movieYear !== filterYear) {
        includeMovie = false;
      }
    }
    
    if (filters.genre && movie.Genre) {
      const movieGenres = movie.Genre.toLowerCase().split(", ");
      const filterGenre = filters.genre.toLowerCase();
      let genreMatch = false;
      
      for (let j = 0; j < movieGenres.length; j++) {
        if (movieGenres[j].includes(filterGenre)) {
          genreMatch = true;
          break;
        }
      }
      
      if (!genreMatch) {
        includeMovie = false
      }
    }
    
    if (includeMovie) {
      filteredMovies.push(movie)
    }
  }
  
  return filteredMovies;
};

export const debounce = (func, delay) => {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  }
};

export const throttle = (func, delay) => {
  let timeoutId;
  let lastExecTime = 0;
  return function (...args) {
    const currentTime = Date.now();
    
    if (currentTime - lastExecTime > delay) {
      func.apply(this, args);
      lastExecTime = currentTime;
    } else {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        func.apply(this, args);
        lastExecTime = Date.now();
      }, delay - (currentTime - lastExecTime));
    }
  };
};