import type { Movie } from "../types/movie";

interface MoviesResponse {
  results: Movie[];
}

export async function fetchMovies(query: string): Promise<Movie[]> {
  const params = new URLSearchParams({
    query: query,
  });

  const response = await fetch(
    `https://api.themoviedb.org/3/search/movie?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data: MoviesResponse = await response.json();

  return data.results;
}
