

export type Screen =
  | 'home'
  | 'learn'
  | 'games'
  | 'quiz'
  | 'alphabet-game'
  | 'number-game'
  | 'color-game'
  | 'music-room'
  | 'sticker-book'
  | 'shadow-match'
  | 'balloon-pop'
  | 'animal-sounds'
  | 'odd-one-out'
  | 'shape-match'
  | 'abc-karaoke'
  | 'number-beat'
  | 'animal-jive'
  | 'memory-match'
  | 'fruit-slice'
  | 'puzzle-game'
  | 'drawing-board'
  | 'counting-stars'
  | 'rhyme-time'
  | 'emotion-match'
  | 'math-quiz'
  | 'spelling-bee';

export interface Sticker {
  id: string;
  emoji: string;
  name: string;
  unlocked: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}
