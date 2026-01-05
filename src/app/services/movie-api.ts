import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, firstValueFrom } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
  MovieSummary,
  MovieDetail,
  TMDbSearchResponse,
  TMDbMovieDetail,
  TMDbCreditsResponse,
  CastMember
} from '../models/movie.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class MovieApi {
  private readonly apiKey = environment.tmdbApiKey;
  private readonly baseUrl = 'https://api.themoviedb.org/3';
  private readonly imageBaseUrl = 'https://image.tmdb.org/t/p';

  constructor(private http: HttpClient) {}

  searchMovies(query: string): Observable<MovieSummary[]> {
    if (!query.trim()) {
      return throwError(() => new Error('Search query cannot be empty'));
    }

    const url = `${this.baseUrl}/search/movie`;
    const params = {
      api_key: this.apiKey,
      query: query.trim(),
      language: 'it-IT'
    };

    return this.http.get<TMDbSearchResponse>(url, { params }).pipe(
      map(response => response.results.map(movie => ({
        id: movie.id.toString(),
        title: movie.title,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : undefined,
        posterPath: movie.poster_path
          ? `${this.imageBaseUrl}/w500${movie.poster_path}`
          : undefined
      }))),
      catchError(this.handleError)
    );
  }

  getPopularMovies(): Observable<MovieSummary[]> {
    const url = `${this.baseUrl}/movie/popular`;
    const params = {
      api_key: this.apiKey,
      language: 'it-IT',
      page: '1'
    };

    return this.http.get<TMDbSearchResponse>(url, { params }).pipe(
      map(response => response.results.slice(0, 12).map(movie => ({
        id: movie.id.toString(),
        title: movie.title,
        year: movie.release_date ? new Date(movie.release_date).getFullYear() : undefined,
        posterPath: movie.poster_path
          ? `${this.imageBaseUrl}/w500${movie.poster_path}`
          : undefined
      }))),
      catchError(this.handleError)
    );
  }

  getMovieDetails(id: string): Observable<MovieDetail> {
    console.log('getMovieDetails called with ID:', id);
    const movieUrl = `${this.baseUrl}/movie/${id}`;
    const creditsUrl = `${this.baseUrl}/movie/${id}/credits`;
    const params = {
      api_key: this.apiKey,
      language: 'it-IT'
    };

    console.log('Fetching from URLs:', { movieUrl, creditsUrl });

    const movieDetails$ = this.http.get<TMDbMovieDetail>(movieUrl, { params });
    const credits$ = this.http.get<TMDbCreditsResponse>(creditsUrl, { params });

    return new Observable<MovieDetail>(observer => {
      Promise.all([
        firstValueFrom(movieDetails$),
        firstValueFrom(credits$)
      ]).then(([movieData, creditsData]) => {
        console.log('API responses received:', { movieData, creditsData });
        if (!movieData) {
          throw new Error('Movie not found');
        }

        const cast: CastMember[] = creditsData?.cast
          ? creditsData.cast.slice(0, 10).map(actor => ({
              id: actor.id.toString(),
              name: actor.name,
              character: actor.character,
              profilePath: actor.profile_path
                ? `${this.imageBaseUrl}/w185${actor.profile_path}`
                : undefined
            }))
          : [];

        const movieDetail: MovieDetail = {
          id: movieData.id.toString(),
          title: movieData.title,
          overview: movieData.overview,
          runtime: movieData.runtime,
          releaseDate: movieData.release_date,
          voteAverage: movieData.vote_average,
          genres: movieData.genres.map(g => g.name),
          cast,
          posterPath: movieData.poster_path
            ? `${this.imageBaseUrl}/w500${movieData.poster_path}`
            : undefined,
          backdropPath: movieData.backdrop_path
            ? `${this.imageBaseUrl}/original${movieData.backdrop_path}`
            : undefined
        };

        observer.next(movieDetail);
        observer.complete();
      }).catch(error => {
        observer.error(this.handleError(error));
      });
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Si è verificato un errore sconosciuto';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Errore: ${error.error.message}`;
    } else {
      switch (error.status) {
        case 0:
          errorMessage = 'Impossibile connettersi al server. Verifica la tua connessione internet.';
          break;
        case 401:
          errorMessage = 'Chiave API non valida o mancante.';
          break;
        case 404:
          errorMessage = 'Film non trovato.';
          break;
        case 429:
          errorMessage = 'Troppi tentativi. Riprova tra qualche minuto.';
          break;
        default:
          errorMessage = `Errore del server: ${error.status}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }
}
