
const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

const BASE_URL = 'https://api.themoviedb.org/3';

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

const BACKDROP_URL = 'https://image.tmdb.org/t/p/w1280';

// Generic API request
const apiRequest = async (endpoint) => {
  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}?api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('TMDB request failed:', error);
    throw error;
  }
};

// Get trending movies
export const getTrendingMovies = async () => {
  const data = await apiRequest('/trending/movie/week');
  return data.results;
};

// Get popular movies
export const getPopularMovies = async () => {
  const data = await apiRequest('/movie/popular');
  return data.results;
};

// Search movies
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error(`TMDB Error: ${response.status}`);
  }

  const data = await response.json();
  return data.results;
};

// Get movie details
export const getMovieDetails = async (movieId) => {
  return await apiRequest(`/movie/${movieId}`);
};

// Get full poster URL
export const getPosterUrl = (posterPath) => {
  return posterPath
    ? `${IMAGE_URL}${posterPath}`
    : null;
};

// Get full backdrop URL
export const getBackdropUrl = (backdropPath) => {
  return backdropPath
    ? `${BACKDROP_URL}${backdropPath}`
    : null;
};
