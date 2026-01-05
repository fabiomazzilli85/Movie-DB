export interface Annotation {
  id: string;
  text: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AnnotationStorage {
  annotations: {
    [movieId: string]: Annotation[];
  };
  version: string;
}
