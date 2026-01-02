import React, { useEffect, useState } from 'react';
import { Button, Icons, Card, PageTitle } from '../components/UIComponents';
import { OperationType } from '../types';
import { generateTableData } from '../services/mathService';

interface LearnViewProps {
  number: number;
  operation: OperationType;
  onBack: () => void;
  onStartQuiz: () => void;
}

export const LearnView: React.FC<LearnViewProps> = ({ number, operation, onBack, onStartQuiz }) => {
  const [tableData, setTableData] = useState<string[]>([]);
  
  useEffect(() => {
    setTableData(generateTableData(number, operation));
  }, [number, operation]);

  const bgColor = operation === OperationType.ADDITION ? 'bg-blue-50' : 'bg-red-50';
  const textColor = operation === OperationType.ADDITION ? 'text-blue-600' : 'text-red-600';
  const opSymbol = operation === OperationType.ADDITION ? '+' : '-';

  return (
    <div className="w-full max-w-2xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <Icons.ArrowLeft />
        </Button>
        <h2 className={`text-2xl font-bold ${textColor}`}>
          Sifir {opSymbol} {number}
        </h2>
        <div className="w-10"></div> {/* Spacer for center alignment */}
      </div>

      <Card className="flex-1 overflow-y-auto mb-6 bg-white/80 backdrop-blur border-2 border-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {tableData.map((row, idx) => (
            <div 
              key={idx} 
              className={`p-3 rounded-xl text-xl md:text-2xl font-bold text-center border-b-2 border-gray-100 ${bgColor} text-gray-700`}
            >
              {row}
            </div>
          ))}
        </div>
      </Card>

      <Button variant="success" size="lg" fullWidth onClick={onStartQuiz} className="shadow-green-500/40">
        <span className="mr-2"><Icons.Brain /></span>
        Uji Minda!
      </Button>
    </div>
  );
};