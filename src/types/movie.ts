export type WatchStatus = 'to-watch' | 'watched';

export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  genre: string;
  runtime: number;
  rating: number;
  status: WatchStatus;
  synopsis: string;
  notes: string;
}

export interface MovieFormData {
  title: string;
  director: string;
  year: string;
  genre: string;
  runtime: string;
  rating: string;
  status: WatchStatus;
  synopsis: string;
  notes: string;
}

export type MovieSortOption = 'title-asc' | 'year-desc' | 'rating-desc';