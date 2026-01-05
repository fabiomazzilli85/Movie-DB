export interface MovieSummary {
  id: string;
  title: string;
  year?: number;
  posterPath?: string;
}

export interface CastMember {
  id: string;
  name: string;
  character?: string;
  profilePath?: string;
}

export interface MovieDetail {
  id: string;
  title: string;
  overview: string;
  runtime?: number;
  releaseDate?: string;
  voteAverage?: number;
  genres?: string[];
  cast?: CastMember[];
  posterPath?: string;
  backdropPath?: string;
}

export interface TMDbSearchResponse {
  page: number;
  results: TMDbMovie[];
  total_pages: number;
  total_results: number;
}

export interface TMDbMovie {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
  overview: string;
  vote_average: number;
}

export interface TMDbMovieDetail {
  id: number;
  title: string;
  overview: string;
  runtime: number;
  release_date: string;
  vote_average: number;
  genres: Array<{ id: number; name: string }>;
  poster_path: string | null;
  backdrop_path: string | null;
}

export interface TMDbCreditsResponse {
  id: number;
  cast: Array<{
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
  }>;
}
