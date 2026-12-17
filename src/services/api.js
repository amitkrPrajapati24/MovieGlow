const API_KEY = "60a8407fa38a43a4fb02c497d8b13d1e";
const BASE_URL = import.meta.env.DEV ? "/api" : "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }
  const data = await response.json();
  return data.results || [];
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`
  );
  if (!response.ok) {
    throw new Error(`Failed to search movies: ${response.statusText}`);
  }
  const data = await response.json();
  return data.results || [];
};

