
import React, { useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { ChatMessageBubble } from './ChatMessage';
import { Spinner } from './Spinner';

interface ChatDisplayProps {
  chatHistory: ChatMessage[];
  isLoading: boolean;
}

export const ChatDisplay: React.FC<ChatDisplayProps> = ({ chatHistory, isLoading }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isLoading]);

  return (
    <div className="flex-grow p-4 overflow-y-auto bg-gray-800/50">
      <div className="max-w-4xl mx-auto space-y-6">
        {chatHistory.map((msg, index) => (
          <ChatMessageBubble key={index} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-center items-center p-4">
            <Spinner />
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>
    </div>
  );
};
