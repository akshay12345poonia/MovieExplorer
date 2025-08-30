import axios from 'axios';

const API_KEY = 'c3ee6d83';
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const searchMovies = async (query, page = 1) => {
  try {
    const response = await api.get('', {
      params: {
        apikey: API_KEY,
        s: query,
        page: page,
        type: 'movie'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('API request failed:', error);
    throw new Error('Failed to fetch movies');
  }
};

export const getMovieDetails = async (imdbID) => {
  try {
    const response = await api.get('', {
      params: {
        apikey: API_KEY,
        i: imdbID,
        plot: 'short'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('API request failed:', error);
    throw new Error('Failed to fetch movie details');
  }
};