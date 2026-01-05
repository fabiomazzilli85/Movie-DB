import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieApi } from '../../services/movie-api';
import { AnnotationService } from '../../services/annotation';
import { MovieDetail as MovieDetailModel } from '../../models/movie.model';
import { AnnotationList } from '../annotation-list/annotation-list';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule, AnnotationList],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {
  movie?: MovieDetailModel;
  loading = true;
  error = '';
  movieId = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieApi: MovieApi,
    private annotationService: AnnotationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.movieId = params['id'];
      console.log('Movie ID from route:', this.movieId);
      this.loadMovieDetails();
    });
  }

  loadMovieDetails(): void {
    this.loading = true;
    this.error = '';
    console.log('Loading movie details for ID:', this.movieId);

    this.movieApi.getMovieDetails(this.movieId).subscribe({
      next: (movie) => {
        console.log('Movie details received:', movie);
        this.movie = movie;
        this.loading = false;
        console.log('Loading set to false. Current state:', {
          loading: this.loading,
          hasMovie: !!this.movie,
          movieTitle: this.movie?.title
        });
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading movie details:', error);
        this.error = error.message || 'Impossibile caricare i dettagli del film.';
        this.loading = false;
        console.log('Error occurred. Current state:', {
          loading: this.loading,
          error: this.error
        });
        this.cdr.detectChanges();
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/search']);
  }

  getRuntime(): string {
    if (!this.movie?.runtime) return '';
    const hours = Math.floor(this.movie.runtime / 60);
    const minutes = this.movie.runtime % 60;
    return `${hours}h ${minutes}m`;
  }

  getRating(): string {
    if (!this.movie?.voteAverage) return 'N/A';
    return this.movie.voteAverage.toFixed(1);
  }
}
