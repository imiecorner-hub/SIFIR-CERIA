import React, { useState } from 'react';
import { HomeView } from './views/HomeView';
import { LearnView } from './views/LearnView';
import { QuizView } from './views/QuizView';
import { Button, Icons, Card, PageTitle } from './components/UIComponents';
import { AppMode, OperationType, QuizResult } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [operation, setOperation] = useState<OperationType>(OperationType.ADDITION);
  const [selectedNumber, setSelectedNumber] = useState<number>(1);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [aiFeedback, setAiFeedback] = useState<string>('');

  const handleSelectOperation = (op: OperationType) => {
    setOperation(op);
    setMode(AppMode.SELECT_NUMBER);
  };

  const handleSelectNumber = (num: number) => {
    setSelectedNumber(num);
    setMode(AppMode.ACTION_MENU);
  };

  const handleFinishQuiz = (result: QuizResult, feedback: string) => {
    setQuizResult(result);
    setAiFeedback(feedback);
    setMode(AppMode.RESULT);
  };

  // Render Functions
  const renderNumberSelection = () => (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center mb-6">
        <Button variant="outline" onClick={() => setMode(AppMode.HOME)}>
           <Icons.ArrowLeft />
        </Button>
        <h2 className="text-2xl font-bold ml-4 text-gray-700">
           Pilih Nombor (Sifir {operation === OperationType.ADDITION ? 'Tambah' : 'Tolak'})
        </h2>
      </div>
      
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
          <button
            key={num}
            onClick={() => handleSelectNumber(num)}
            className={`
              aspect-square rounded-2xl text-4xl font-bold shadow-md transition-all hover:scale-105 active:scale-95
              ${operation === OperationType.ADDITION ? 'bg-white text-blue-600 hover:bg-blue-50' : 'bg-white text-red-600 hover:bg-red-50'}
            `}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );

  const renderActionMenu = () => (
    <div className="max-w-md mx-auto text-center">
      <Button variant="outline" className="mb-8 absolute top-4 left-4" onClick={() => setMode(AppMode.SELECT_NUMBER)}>
         <Icons.ArrowLeft />
      </Button>

      <div className="mb-10 mt-12">
        <h2 className="text-5xl font-bold mb-2 text-gray-800">{selectedNumber}</h2>
        <p className="text-xl text-gray-500">
           Sifir {operation === OperationType.ADDITION ? 'Tambah' : 'Tolak'}
        </p>
      </div>

      <div className="flex flex-col gap-6 px-8">
        <Button variant="primary" size="lg" className="h-24 text-2xl" onClick={() => setMode(AppMode.LEARN)}>
           <span className="mr-3"><Icons.Book /></span> Belajar
        </Button>
        <Button variant="success" size="lg" className="h-24 text-2xl" onClick={() => setMode(AppMode.QUIZ)}>
           <span className="mr-3"><Icons.Brain /></span> Kuiz
        </Button>
      </div>
    </div>
  );

  const renderResult = () => {
    if (!quizResult) return null;
    const percentage = Math.round((quizResult.score / quizResult.total) * 100);
    const isGood = percentage >= 80;

    return (
      <div className="max-w-md mx-auto text-center">
        <div className="mb-6">
           {isGood ? <span className="text-8xl block animate-bounce">🏆</span> : <span className="text-8xl block">💪</span>}
        </div>
        
        <PageTitle color={isGood ? "text-green-600" : "text-blue-600"}>
          {percentage}%
        </PageTitle>

        <Card className="mb-8 bg-yellow-50 border-2 border-yellow-200">
          <p className="text-2xl font-bold text-gray-800 mb-2">
            Markah: {quizResult.score} / {quizResult.total}
          </p>
          <div className="mt-4 p-4 bg-white rounded-xl shadow-inner italic text-gray-600">
            "{aiFeedback}"
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Button variant="success" size="lg" fullWidth onClick={() => setMode(AppMode.QUIZ)}>
             <span className="mr-2"><Icons.Refresh /></span> Cuba Lagi
          </Button>
          <Button variant="outline" size="lg" fullWidth onClick={() => setMode(AppMode.ACTION_MENU)}>
             Menu Utama
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-gray-800 font-sans p-4 md:p-8">
      {mode === AppMode.HOME && <HomeView onSelectOperation={handleSelectOperation} />}
      {mode === AppMode.SELECT_NUMBER && renderNumberSelection()}
      {mode === AppMode.ACTION_MENU && renderActionMenu()}
      {mode === AppMode.LEARN && (
        <LearnView 
          number={selectedNumber} 
          operation={operation} 
          onBack={() => setMode(AppMode.ACTION_MENU)}
          onStartQuiz={() => setMode(AppMode.QUIZ)}
        />
      )}
      {mode === AppMode.QUIZ && (
        <QuizView 
          number={selectedNumber} 
          operation={operation} 
          onFinish={handleFinishQuiz}
          onAbort={() => setMode(AppMode.ACTION_MENU)}
        />
      )}
      {mode === AppMode.RESULT && renderResult()}
    </div>
  );
};

export default App;