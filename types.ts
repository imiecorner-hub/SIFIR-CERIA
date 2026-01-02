export enum AppMode {
  HOME = 'HOME',
  SELECT_NUMBER = 'SELECT_NUMBER',
  ACTION_MENU = 'ACTION_MENU',
  LEARN = 'LEARN',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT'
}

export enum OperationType {
  ADDITION = 'ADDITION',
  SUBTRACTION = 'SUBTRACTION'
}

export interface QuizQuestion {
  question: string;
  answer: number;
  options: number[];
  operandA: number;
  operandB: number;
}

export interface QuizResult {
  score: number;
  total: number;
  operation: OperationType;
  number: number;
}