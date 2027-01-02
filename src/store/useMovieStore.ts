import { create } from 'zustand';
import type { Movie, MovieFormData, WatchStatus } from '../types/movie';
import { fetchMovies } from '../services/movieService';

interface MovieStoreState {
  movies: Movie[];
  isLoading: boolean;
  error: string | null;
  isLoggedIn: boolean;
  username: string;
  loadMovies: () => Promise<void>;
  addMovie: (formData: MovieFormData) => void;
  updateMovie: (id: string, formData: MovieFormData) => void;
  deleteMovie: (id: string) => void;
  toggleStatus: (id: string) => void;
  login: (username: string) => void;
  logout: () => void;
}

export const useMovieStore = create<MovieStoreState>((set, get) => ({
  movies: [],
  isLoading: false,
  error: null,
  isLoggedIn: false,
  username: '',

  // Fetch initial movie list from local JSON (only once if already loaded)
  loadMovies: async () => {
    if (get().movies.length > 0) {
      return;
    }

    set({ isLoading: true, error: null });

    try {
      const data = await fetchMovies();
      set({ movies: data, isLoading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong while loading movies.';
      set({ error: message, isLoading: false });
    }
  },

  // Create a new movie with a simple timestamp ID and add it to the top of the list
  addMovie: (formData: MovieFormData) => {
    const newMovie: Movie = {
      id: `m-${Date.now()}`,
      title: formData.title.trim(),
      director: formData.director.trim(),
      year: Number(formData.year),
      genre: formData.genre.trim(),
      runtime: Number(formData.runtime),
      rating: Number(formData.rating),
      status: formData.status,
      synopsis: formData.synopsis.trim(),
      notes: formData.notes.trim(),
    };

    // Keep state immutable by creating a new array instead of using push()
    set((state) => ({
      movies: [newMovie, ...state.movies],
    }));
  },

  // Update only the matching movie by ID, leaving all other movies unchanged
  updateMovie: (id: string, formData: MovieFormData) => {
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === id
          ? {
              ...movie,
              title: formData.title.trim(),
              director: formData.director.trim(),
              year: Number(formData.year),
              genre: formData.genre.trim(),
              runtime: Number(formData.runtime),
              rating: Number(formData.rating),
              status: formData.status,
              synopsis: formData.synopsis.trim(),
              notes: formData.notes.trim(),
            }
          : movie
      ),
    }));
  },

  // Remove the movie with the matching ID from the list
  deleteMovie: (id: string) => {
    set((state) => ({
      movies: state.movies.filter((movie) => movie.id !== id),
    }));
  },

  // Switch watch status between 'to-watch' and 'watched'
  toggleStatus: (id: string) => {
    set((state) => ({
      movies: state.movies.map((movie) => {
        if (movie.id !== id) {
          return movie;
        }
        const nextStatus: WatchStatus = movie.status === 'watched' ? 'to-watch' : 'watched';
        return { ...movie, status: nextStatus };
      }),
    }));
  },

  // Mock login for protected routes (no real backend)
  login: (username: string) => {
    set({
      isLoggedIn: true,
      username: username.trim() || 'xiaobeiqi',
    });
  },

  logout: () => {
    set({
      isLoggedIn: false,
      username: '',
    });
  },
}));