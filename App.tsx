
import React, { useState, useCallback } from 'react';
import { CustomGpt, ChatMessage } from './types';
import { Role } from './types';
import { CUSTOM_GPTS } from './constants';
import { GptSelector } from './components/GptSelector';
import { ChatDisplay } from './components/ChatDisplay';
import { PromptInput } from './components/PromptInput';
import { generateContent } from './services/geminiService';

function App() {
  const [selectedGpt, setSelectedGpt] = useState<CustomGpt>(CUSTOM_GPTS[0]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGptSelect = useCallback((gpt: CustomGpt) => {
    setSelectedGpt(gpt);
    setChatHistory([]); // Clear chat history when switching GPT
    setError(null);
  }, []);

  const handleSendPrompt = async (prompt: string, grade: number) => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);

    const userMessage: ChatMessage = { role: Role.USER, content: `Grade ${grade}: ${prompt}` };
    setChatHistory(prev => [...prev, userMessage]);

    try {
      const responseText = await generateContent(selectedGpt, prompt, grade);
      const aiMessage: ChatMessage = { role: Role.AI, content: responseText };
      setChatHistory(prev => [...prev, aiMessage]);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(errorMessage);
      const errorMsg: ChatMessage = { role: Role.AI, content: `Error: ${errorMessage}` };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const welcomeMessage: ChatMessage = {
    role: Role.AI,
    content: `Welcome! You have selected **${selectedGpt.name}**. How can I help you today? Please select a grade and type your request below.`,
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-200 font-sans">
      <header className="p-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-center text-cyan-400">Educational AI Assistants</h1>
      </header>

      <main className="flex flex-col flex-grow overflow-hidden">
        <GptSelector
          gpts={CUSTOM_GPTS}
          selectedGpt={selectedGpt}
          onSelect={handleGptSelect}
        />
        <ChatDisplay 
          chatHistory={chatHistory.length > 0 ? chatHistory : [welcomeMessage]} 
          isLoading={isLoading} 
        />
      </main>

      <footer className="p-4 border-t border-gray-700 bg-gray-900">
        {error && <p className="text-red-500 text-center mb-2">{error}</p>}
        <PromptInput
          selectedGptName={selectedGpt.name}
          onSend={handleSendPrompt}
          isLoading={isLoading}
        />
      </footer>
    </div>
  );
}

export default App;
