
import React, { useState } from 'react';

interface PromptInputProps {
  selectedGptName: string;
  onSend: (prompt: string, grade: number) => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ selectedGptName, onSend, isLoading }) => {
  const [prompt, setPrompt] = useState('');
  const [grade, setGrade] = useState(8); // Default grade

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSend(prompt, grade);
      setPrompt('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-xl border border-gray-700 focus-within:ring-2 focus-within:ring-cyan-500 transition-shadow duration-200">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Ask ${selectedGptName}...`}
          className="flex-grow bg-transparent text-gray-200 placeholder-gray-500 focus:outline-none resize-none"
          rows={1}
          disabled={isLoading}
        />
        <div className="flex items-center space-x-3">
          <div className="relative">
            <select
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              className="bg-gray-700 text-white rounded-md py-2 pl-3 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-cyan-600"
              disabled={isLoading}
            >
              <option disabled>Grade</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="p-2 rounded-full bg-cyan-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-cyan-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </form>
  );
};
