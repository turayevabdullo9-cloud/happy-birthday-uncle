export interface Wish {
  id: string;
  sender: string;
  text: string;
  relationship: string;
  date: string;
  category: 'soglik' | 'baxt' | 'duo' | 'tabrik';
  likes: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imagePath: string;
  customUploaded?: boolean;
  category: string;
  date?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Milestone {
  year: number;
  age: number;
  title: string;
  description: string;
}
