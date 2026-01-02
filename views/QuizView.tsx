import React, { useState, useEffect } from 'react';
import { Button, Icons, Card } from '../components/UIComponents';
import { OperationType, QuizQuestion, QuizResult } from '../types';
import { generateQuiz } from '../services/mathService';
import { getGeminiFeedback } from '../services/geminiService';

interface QuizViewProps {
  number: number;
  operation: OperationType;
  onFinish: (result: QuizResult, feedback: string) => void;
  onAbort: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ number, operation, onFinish, onAbort }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showNext, setShowNext] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const q = generateQuiz(number, operation);
    setQuestions(q);
    setIsLoading(false);
  }, [number, operation]);

  const handleAnswer = (option: number) => {
    if (selectedOption !== null) return; // Prevent double click

    setSelectedOption(option);
    const correct = option === questions[currentIndex].answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(s => s + 1);
    }

    setTimeout(() => {
      setShowNext(true);
    }, 1000);
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsCorrect(null);
      setShowNext(false);
    } else {
      // Finish
      setIsSubmitting(true);
      const finalScore = score + (isCorrect ? 0 : 0); // score is already updated in handleAnswer, but let's be careful. 
      // Actually score updates immediately in handleAnswer.
      
      const feedback = await getGeminiFeedback(score, questions.length, operation, number);
      
      onFinish({
        score: score,
        total: questions.length,
        operation,
        number
      }, feedback);
    }
  };

  if (isLoading) return <div className="text-center p-10 font-bold text-gray-500">Menyediakan soalan...</div>;
  if (isSubmitting) return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p className="text-lg font-bold text-blue-600">Cikgu AI sedang menyemak jawapan...</p>
    </div>
  );

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="w-full max-w-xl mx-auto h-full flex flex-col">
       {/* Header */}
       <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="sm" onClick={onAbort} disabled={showNext}>
           X
        </Button>
        <div className="font-bold text-gray-600">
          Soalan {currentIndex + 1} / {questions.length}
        </div>
        <div className="w-8"></div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <div className="bg-blue-500 h-3 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Question Card */}
      <Card className="mb-8 flex flex-col items-center justify-center min-h-[160px] relative overflow-hidden">
        <h2 className="text-5xl font-bold text-gray-800 tracking-wide">
          {currentQ.question}
        </h2>
        {isCorrect !== null && (
           <div className={`absolute bottom-0 w-full text-center p-2 font-bold text-white ${isCorrect ? 'bg-green-500' : 'bg-red-500'} animate-bounce-short`}>
             {isCorrect ? 'BETUL! 🎉' : `SALAH! Jawapan: ${currentQ.answer}`}
           </div>
        )}
      </Card>

      {/* Options */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {currentQ.options.map((opt, idx) => {
          let btnVariant: 'outline' | 'success' | 'danger' = 'outline';
          if (selectedOption !== null) {
            if (opt === currentQ.answer) btnVariant = 'success';
            else if (opt === selectedOption && !isCorrect) btnVariant = 'danger';
          }

          return (
            <Button
              key={idx}
              variant={btnVariant}
              size="lg"
              onClick={() => handleAnswer(opt)}
              disabled={selectedOption !== null}
              className={`h-24 text-3xl transition-all duration-300 ${selectedOption === null ? 'hover:scale-105' : ''}`}
            >
              {opt}
            </Button>
          )
        })}
      </div>

      {/* Next Button */}
      {showNext && (
        <Button variant="primary" size="lg" fullWidth onClick={handleNext} className="mt-auto animate-pulse">
          {currentIndex === questions.length - 1 ? 'Tamat Kuiz' : 'Soalan Seterusnya'}
        </Button>
      )}
    </div>
  );
};