import { Injectable } from '@angular/core';
import { Annotation, AnnotationStorage } from '../models/annotation.model';

@Injectable({
  providedIn: 'root',
})
export class AnnotationService {
  private readonly STORAGE_KEY = 'movie-annotations';
  private readonly STORAGE_VERSION = '1.0';

  constructor() {
    this.initializeStorage();
  }

  private initializeStorage(): void {
    const existing = localStorage.getItem(this.STORAGE_KEY);
    if (!existing) {
      const initialData: AnnotationStorage = {
        annotations: {},
        version: this.STORAGE_VERSION
      };
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(initialData));
    }
  }

  private getStorage(): AnnotationStorage {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) {
      return {
        annotations: {},
        version: this.STORAGE_VERSION
      };
    }

    try {
      const parsed = JSON.parse(data) as AnnotationStorage;

      // Migration logic if version changes
      if (parsed.version !== this.STORAGE_VERSION) {
        // Perform migration here if needed
        parsed.version = this.STORAGE_VERSION;
        this.saveStorage(parsed);
      }

      return parsed;
    } catch (error) {
      console.error('Error parsing annotation storage:', error);
      return {
        annotations: {},
        version: this.STORAGE_VERSION
      };
    }
  }

  private saveStorage(storage: AnnotationStorage): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(storage));
    } catch (error) {
      console.error('Error saving to localStorage:', error);

      // Check if quota exceeded
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        throw new Error('Spazio di archiviazione esaurito. Elimina alcune annotazioni per liberare spazio.');
      }

      throw new Error('Impossibile salvare le annotazioni.');
    }
  }

  getAnnotations(movieId: string): Annotation[] {
    if (!movieId) {
      return [];
    }

    const storage = this.getStorage();
    return storage.annotations[movieId] || [];
  }

  addAnnotation(movieId: string, text: string): Annotation {
    if (!movieId) {
      throw new Error('Movie ID is required');
    }

    if (!text.trim()) {
      throw new Error('Annotation text cannot be empty');
    }

    // Limit text length to prevent storage issues
    const maxLength = 5000;
    if (text.length > maxLength) {
      throw new Error(`L'annotazione è troppo lunga. Massimo ${maxLength} caratteri.`);
    }

    const storage = this.getStorage();

    if (!storage.annotations[movieId]) {
      storage.annotations[movieId] = [];
    }

    const newAnnotation: Annotation = {
      id: this.generateId(),
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    storage.annotations[movieId].push(newAnnotation);
    this.saveStorage(storage);

    return newAnnotation;
  }

  updateAnnotation(movieId: string, annotationId: string, text: string): void {
    if (!movieId || !annotationId) {
      throw new Error('Movie ID and Annotation ID are required');
    }

    if (!text.trim()) {
      throw new Error('Annotation text cannot be empty');
    }

    const maxLength = 5000;
    if (text.length > maxLength) {
      throw new Error(`L'annotazione è troppo lunga. Massimo ${maxLength} caratteri.`);
    }

    const storage = this.getStorage();
    const annotations = storage.annotations[movieId];

    if (!annotations) {
      throw new Error('No annotations found for this movie');
    }

    const annotationIndex = annotations.findIndex(a => a.id === annotationId);

    if (annotationIndex === -1) {
      throw new Error('Annotation not found');
    }

    annotations[annotationIndex].text = text.trim();
    annotations[annotationIndex].updatedAt = new Date().toISOString();

    this.saveStorage(storage);
  }

  deleteAnnotation(movieId: string, annotationId: string): void {
    if (!movieId || !annotationId) {
      throw new Error('Movie ID and Annotation ID are required');
    }

    const storage = this.getStorage();
    const annotations = storage.annotations[movieId];

    if (!annotations) {
      return;
    }

    storage.annotations[movieId] = annotations.filter(a => a.id !== annotationId);

    // Clean up empty movie entries
    if (storage.annotations[movieId].length === 0) {
      delete storage.annotations[movieId];
    }

    this.saveStorage(storage);
  }

  deleteAllAnnotations(movieId: string): void {
    if (!movieId) {
      throw new Error('Movie ID is required');
    }

    const storage = this.getStorage();
    delete storage.annotations[movieId];
    this.saveStorage(storage);
  }

  getAnnotationCount(movieId: string): number {
    return this.getAnnotations(movieId).length;
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
  }
}
