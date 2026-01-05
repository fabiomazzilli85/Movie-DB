import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { MovieApi } from '../../services/movie-api';
import { MovieSummary } from '../../models/movie.model';

@Component({
  selector: 'app-search-bar',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar implements OnInit, OnDestroy {
  searchQuery = '';
  movies: MovieSummary[] = [];
  loading = false;
  error = '';
  showingPopular = true;
  private searchSubject = new Subject<string>();
  private subscription?: Subscription;

  constructor(
    private movieApi: MovieApi,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // Carica film popolari all'avvio
    this.loadPopularMovies();

    this.subscription = this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(query => {
        if (!query.trim()) {
          this.showingPopular = true;
          this.loadPopularMovies();
          return [];
        }

        this.loading = true;
        this.error = '';
        this.showingPopular = false;
        return this.movieApi.searchMovies(query);
      })
    ).subscribe({
      next: (movies) => {
        if (!this.showingPopular) {
          this.movies = movies;
          this.loading = false;
          if (movies.length === 0 && this.searchQuery.trim()) {
            this.error = 'Nessun film trovato. Prova con un altro titolo.';
          }
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        this.error = error.message || 'Si è verificato un errore durante la ricerca.';
        this.loading = false;
        this.movies = [];
        this.cdr.detectChanges();
      }
    });
  }

  loadPopularMovies(): void {
    this.loading = true;
    this.error = '';
    console.log('Loading popular movies...');
    this.movieApi.getPopularMovies().subscribe({
      next: (movies) => {
        console.log('Popular movies received:', movies);
        this.movies = movies;
        this.loading = false;
        console.log('Loading state:', { loading: this.loading, movieCount: this.movies.length });
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading popular movies:', error);
        this.error = error.message || 'Impossibile caricare i film popolari.';
        this.loading = false;
        this.movies = [];
        this.cdr.detectChanges();
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  onSearchChange(): void {
    this.searchSubject.next(this.searchQuery);
  }

  selectMovie(movie: MovieSummary): void {
    this.router.navigate(['/movie', movie.id]);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.error = '';
    this.showingPopular = true;
    this.loadPopularMovies();
  }
}
