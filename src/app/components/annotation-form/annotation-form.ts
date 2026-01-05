import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AnnotationService } from '../../services/annotation';
import { Annotation } from '../../models/annotation.model';

@Component({
  selector: 'app-annotation-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './annotation-form.html',
  styleUrl: './annotation-form.css',
})
export class AnnotationForm {
  @Input() movieId!: string;
  @Output() annotationAdded = new EventEmitter<Annotation>();

  annotationText = '';
  error = '';
  isSubmitting = false;

  constructor(private annotationService: AnnotationService) {}

  addAnnotation(): void {
    if (!this.annotationText.trim()) {
      this.error = 'Il testo dell\'annotazione non può essere vuoto';
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    try {
      const newAnnotation = this.annotationService.addAnnotation(
        this.movieId,
        this.annotationText
      );

      this.annotationAdded.emit(newAnnotation);
      this.annotationText = '';
      this.error = '';
    } catch (error: any) {
      this.error = error.message || 'Errore nell\'aggiunta dell\'annotazione';
    } finally {
      this.isSubmitting = false;
    }
  }

  clearForm(): void {
    this.annotationText = '';
    this.error = '';
  }
}
