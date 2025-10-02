
import React from 'react';
import { ChatMessage, Role } from '../types';

interface ChatMessageBubbleProps {
  message: ChatMessage;
}

// Simple markdown-like text formatter
const formatContent = (text: string) => {
    // Bold: **text** -> <strong>text</strong>
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic: *text* -> <em>text</em>
    formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Lists: * item -> <li>item</li>
    formattedText = formattedText.replace(/^\s*\*\s(.*)/gm, '<li class="ml-4 list-disc">$1</li>');
    // Wrap list items in ul
    if (formattedText.includes('<li')) {
        formattedText = '<ul>' + formattedText.replace(/<\/li>\n<li/g, '</li><li') + '</ul>';
    }
    return formattedText.replace(/\n/g, '<br />');
};

export const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  const bubbleClasses = isUser
    ? "bg-blue-600/80 self-end rounded-tl-xl rounded-tr-xl rounded-bl-xl"
    : "bg-gray-700/80 self-start rounded-tr-xl rounded-tl-xl rounded-br-xl";

  const containerClasses = isUser ? "flex justify-end" : "flex justify-start";
  
  const formattedContentHtml = formatContent(message.content);

  return (
    <div className={containerClasses}>
      <div className={`p-4 max-w-2xl text-white ${bubbleClasses} prose prose-invert`}>
         <div dangerouslySetInnerHTML={{ __html: formattedContentHtml }} />
      </div>
    </div>
  );
};
