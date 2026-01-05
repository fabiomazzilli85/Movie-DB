import { Routes } from '@angular/router';
import { MovieDetail } from './components/movie-detail/movie-detail';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/search',
    pathMatch: 'full'
  },
  {
    path: 'search',
    loadComponent: () => import('./components/search-bar/search-bar').then(m => m.SearchBar)
  },
  {
    path: 'movie/:id',
    component: MovieDetail
  },
  {
    path: '**',
    redirectTo: '/search'
  }
];
