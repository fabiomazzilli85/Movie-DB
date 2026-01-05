import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnnotationService } from '../../services/annotation';
import { Annotation } from '../../models/annotation.model';
import { AnnotationForm } from '../annotation-form/annotation-form';

@Component({
  selector: 'app-annotation-list',
  imports: [CommonModule, FormsModule, AnnotationForm],
  templateUrl: './annotation-list.html',
  styleUrl: './annotation-list.css',
})
export class AnnotationList implements OnInit {
  @Input() movieId!: string;

  annotations: Annotation[] = [];
  editingAnnotationId: string | null = null;
  editingText = '';
  error = '';

  constructor(private annotationService: AnnotationService) {}

  ngOnInit(): void {
    this.loadAnnotations();
  }

  loadAnnotations(): void {
    try {
      this.annotations = this.annotationService.getAnnotations(this.movieId);
      this.error = '';
    } catch (error) {
      this.error = 'Errore nel caricamento delle annotazioni';
      console.error(error);
    }
  }

  onAnnotationAdded(annotation: Annotation): void {
    this.loadAnnotations();
  }

  startEdit(annotation: Annotation): void {
    this.editingAnnotationId = annotation.id;
    this.editingText = annotation.text;
    this.error = '';
  }

  cancelEdit(): void {
    this.editingAnnotationId = null;
    this.editingText = '';
    this.error = '';
  }

  saveEdit(annotationId: string): void {
    try {
      this.annotationService.updateAnnotation(
        this.movieId,
        annotationId,
        this.editingText
      );
      this.editingAnnotationId = null;
      this.editingText = '';
      this.error = '';
      this.loadAnnotations();
    } catch (error: any) {
      this.error = error.message || 'Errore nel salvataggio dell\'annotazione';
    }
  }

  deleteAnnotation(annotationId: string): void {
    if (confirm('Sei sicuro di voler eliminare questa annotazione?')) {
      try {
        this.annotationService.deleteAnnotation(this.movieId, annotationId);
        this.error = '';
        this.loadAnnotations();
      } catch (error: any) {
        this.error = error.message || 'Errore nell\'eliminazione dell\'annotazione';
      }
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
