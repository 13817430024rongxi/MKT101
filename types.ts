export enum SlideType {
  TITLE = 'TITLE',
  CONTENT = 'CONTENT',
  SPLIT = 'SPLIT', // Image left, text right
  DIAGRAM = 'DIAGRAM', // Special layout for "Connecting the Dots"
  CONCLUSION = 'CONCLUSION',
  REFERENCES = 'REFERENCES'
}

export interface Slide {
  id: string;
  type: SlideType;
  title: string;
  subtitle?: string;
  content: string[];
  image?: string;
  notes?: string; // AI generated or manual speaker notes
}

export interface PresentationData {
  title: string;
  author: string;
  slides: Slide[];
}
