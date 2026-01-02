import React from 'react';
import { Button, PageTitle, Card } from '../components/UIComponents';
import { OperationType } from '../types';

interface HomeViewProps {
  onSelectOperation: (op: OperationType) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectOperation }) => {
  return (
    <div className="max-w-md mx-auto w-full">
      <div className="mb-8 text-center">
         <span className="text-6xl">🧮</span>
         <PageTitle color="text-blue-600">Sifir Ceria</PageTitle>
         <p className="text-gray-500 text-lg font-medium">Jom belajar matematik dengan seronok!</p>
      </div>

      <div className="grid grid-cols-1 gap-6 px-4">
        <Button 
          variant="primary" 
          size="xl" 
          fullWidth
          onClick={() => onSelectOperation(OperationType.ADDITION)}
          className="flex flex-col gap-2 h-40"
        >
          <span className="text-6xl">+</span>
          <span>Tambah</span>
        </Button>
        
        <Button 
          variant="danger" 
          size="xl" 
          fullWidth
          onClick={() => onSelectOperation(OperationType.SUBTRACTION)}
          className="flex flex-col gap-2 h-40"
        >
          <span className="text-6xl">-</span>
          <span>Tolak</span>
        </Button>
      </div>
      
      <div className="mt-12 text-center text-gray-400 text-sm">
        Sesuai untuk murid Tahun 1, 2 & 3
      </div>
    </div>
  );
};