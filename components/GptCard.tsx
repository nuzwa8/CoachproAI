
import React from 'react';
import { CustomGpt } from '../types';

interface GptCardProps {
  gpt: CustomGpt;
  isSelected: boolean;
  onClick: () => void;
}

export const GptCard: React.FC<GptCardProps> = ({ gpt, isSelected, onClick }) => {
  const baseClasses = "flex-shrink-0 w-60 p-4 rounded-lg cursor-pointer transition-all duration-300 ease-in-out transform hover:-translate-y-1";
  const selectedClasses = "bg-cyan-800/50 border-2 border-cyan-400 shadow-lg";
  const unselectedClasses = "bg-gray-800 border border-gray-700 hover:bg-gray-700";

  return (
    <div
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      onClick={onClick}
    >
      <h3 className="font-bold text-lg text-white">{gpt.name}</h3>
      <p className="text-sm text-gray-400 mt-1">{gpt.description}</p>
    </div>
  );
};
