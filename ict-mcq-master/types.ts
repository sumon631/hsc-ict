export interface Question {
  id: string;
  sectionId: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0 for 'a', 1 for 'b', etc.
  explanation: string;
}

export interface Section {
  id: string;
  title: string;
}

export interface UserAnswers {
  [questionId: string]: number; // Maps question ID to selected option index
}