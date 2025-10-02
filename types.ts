
export interface CustomGpt {
  id: string;
  name: string;
  description: string;
  systemInstruction: string;
}

export enum Role {
  USER = 'user',
  AI = 'ai',
}

export interface ChatMessage {
  role: Role;
  content: string;
}
