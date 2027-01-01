import type { Movie } from '../types/movie';

// Using Vite's BASE_URL so the fetch path works both locally and on GitHub Pages
const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`;

// Helper to simulate a short network delay so loading states are visible
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchMovies(): Promise<Movie[]> {
  await delay(400);

  const response = await fetch(MOVIES_URL);

  if (!response.ok) {
    throw new Error(`Failed to load movies (status: ${response.status})`);
  }

  const data: Movie[] = await response.json();
  return data;
}