import { OperationType, QuizQuestion } from '../types';

export const generateTableData = (number: number, operation: OperationType): string[] => {
  const rows: string[] = [];
  for (let i = 1; i <= 12; i++) {
    if (operation === OperationType.ADDITION) {
      rows.push(`${i} + ${number} = ${i + number}`);
    } else {
      // For subtraction, we start from number up to number + 11 usually,
      // but standard "Sifir Tolak 1" is 1-1, 2-1...
      // Let's do: (i + number) - number = i.
      // E.g. Sifir 1: 1-1=0, 2-1=1... 13-1=12
      // Or 2-1=1, 3-1=2... depending on curriculum.
      // Let's use (Answer + Number) - Number = Answer
      // Where Answer goes 1 to 12.
      // So Question is: (i + number) - number = i
      const minuend = i + number;
      rows.push(`${minuend} - ${number} = ${i}`);
    }
  }
  return rows;
};

export const generateQuiz = (number: number, operation: OperationType): QuizQuestion[] => {
  const questions: QuizQuestion[] = [];
  
  for (let i = 1; i <= 12; i++) {
    let qText = '';
    let correctAnswer = 0;
    let opA = 0;
    let opB = 0;

    if (operation === OperationType.ADDITION) {
      // Randomize order: i + number OR number + i
      if (Math.random() > 0.5) {
        qText = `${i} + ${number} = ?`;
      } else {
        qText = `${number} + ${i} = ?`;
      }
      correctAnswer = i + number;
      opA = i;
      opB = number;
    } else {
      // Subtraction: (i + number) - number = i
      // e.g. if Number is 2. 3 - 2 = 1.
      const minuend = i + number;
      qText = `${minuend} - ${number} = ?`;
      correctAnswer = i;
      opA = minuend;
      opB = number;
    }

    // Generate options
    const options = new Set<number>();
    options.add(correctAnswer);
    
    while (options.size < 4) {
      // Generate close wrong answers
      const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
      const wrong = correctAnswer + offset;
      if (wrong >= 0 && wrong !== correctAnswer) {
        options.add(wrong);
      } else {
         // Fallback random
         options.add(Math.floor(Math.random() * 20));
      }
    }

    questions.push({
      question: qText,
      answer: correctAnswer,
      options: Array.from(options).sort(() => Math.random() - 0.5),
      operandA: opA,
      operandB: opB
    });
  }

  // Shuffle questions
  return questions.sort(() => Math.random() - 0.5);
};