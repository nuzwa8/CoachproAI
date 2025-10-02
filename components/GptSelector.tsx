
import React from 'react';
import { CustomGpt } from '../types';
import { GptCard } from './GptCard';

interface GptSelectorProps {
  gpts: CustomGpt[];
  selectedGpt: CustomGpt;
  onSelect: (gpt: CustomGpt) => void;
}

export const GptSelector: React.FC<GptSelectorProps> = ({ gpts, selectedGpt, onSelect }) => {
  return (
    <div className="p-4 border-b border-gray-700">
      <h2 className="text-sm font-semibold mb-3 text-gray-400 px-2">CHOOSE AN ASSISTANT</h2>
      <div className="flex space-x-4 overflow-x-auto pb-3">
        {gpts.map((gpt) => (
          <GptCard
            key={gpt.id}
            gpt={gpt}
            isSelected={selectedGpt.id === gpt.id}
            onClick={() => onSelect(gpt)}
          />
        ))}
      </div>
    </div>
  );
};
