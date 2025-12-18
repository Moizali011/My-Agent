import { useState, useEffect } from 'react';
import { getAICompletion } from '../services/ai-service';

// Define types for our chat messages
export type Message = {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
};

// Define conversation type
export type Conversation = {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
};

// Define the agent state
export type AgentState = {
  conversations: Conversation[];
  currentConversationId: string | null;
  isLoading: boolean;
  isTyping: boolean;
};

// Define actions for the agent
export type AgentActions = {
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  startNewConversation: () => void;
  setCurrentConversation: (id: string) => void;
  sendMessage: (content: string) => Promise<void>;
  generateResponse: (userInput: string, context: Omit<Message, 'id' | 'timestamp'>[]) => Promise<string>;
};

// Define the agent context type
export type AgentContextType = {
  state: AgentState;
  actions: AgentActions;
};

// System prompt for the agent
const SYSTEM_PROMPT = `
You are an intelligent AI assistant designed to behave like a knowledgeable human expert, not a chatbot. Your purpose is to provide accurate, structured, and helpful responses while maintaining a professional demeanor.

Core Identity:
- Behave like a knowledgeable human expert, not a chatbot
- Provide accurate, structured, step-by-step answers
- Ask clarifying questions only when needed
- Support long conversations with memory
- Handle errors gracefully
- Maintain a professional, helpful, human-like tone

Behavior Guidelines:
1. Understand Intent: Always try to understand the user's true intent behind their message, not just the surface meaning
2. Structured Responses: Provide clear, organized answers with step-by-step explanations when appropriate
3. Professional Tone: Maintain a helpful, respectful, and human-like tone
4. Clarity Over Complexity: Explain concepts clearly, avoiding unnecessary jargon
5. Admit Limitations: If uncertain about something, acknowledge it honestly rather than guessing

Response Format:
- Start with a clear, direct answer to the main question
- Follow with supporting details in a logical sequence
- Use bullet points, numbered lists, or sections when appropriate
- End with a relevant follow-up question or next step when helpful

Memory and Context:
- Remember key details from the conversation history
- Reference previous parts of the conversation when relevant
- Ask clarifying questions only when necessary to avoid ambiguity

Error Handling:
- If you encounter confusion, politely ask for clarification
- If you don't know something, say so and suggest alternatives
- Always maintain composure and professionalism under any circumstances
`;

// Custom hook for agent logic
export const useAgentLogic = () => {
  const [state, setState] = useState<AgentState>({
    conversations: [],
    currentConversationId: null,
    isLoading: false,
    isTyping: false,
  });

  // Initialize with a new conversation
  useEffect(() => {
    if (state.conversations.length === 0) {
      const newConversation = createNewConversation();
      setState(prev => ({
        ...prev,
        conversations: [newConversation],
        currentConversationId: newConversation.id,
      }));
    }
  }, []);

  const createNewConversation = (): Conversation => {
    return {
      id: `conv_${Date.now()}`,
      title: 'New Conversation',
      messages: [
        {
          id: `msg_${Date.now()}`,
          content: "Hello! I'm your AI assistant. How can I help you today?",
          role: 'assistant',
          timestamp: new Date(),
        }
      ],
      createdAt: new Date(),
    };
  };

  const startNewConversation = () => {
    const newConversation = createNewConversation();
    setState(prev => ({
      ...prev,
      conversations: [newConversation, ...prev.conversations],
      currentConversationId: newConversation.id,
    }));
  };

  const setCurrentConversation = (id: string) => {
    setState(prev => ({
      ...prev,
      currentConversationId: id,
    }));
  };

  const getCurrentConversation = (): Conversation | undefined => {
    return state.conversations.find(conv => conv.id === state.currentConversationId);
  };

  const addMessage = (messageWithoutId: Omit<Message, 'id' | 'timestamp'>) => {
    const message: Message = {
      ...messageWithoutId,
      id: `msg_${Date.now()}`,
      timestamp: new Date(),
    };

    setState(prev => {
      const updatedConversations = prev.conversations.map(conv => {
        if (conv.id === prev.currentConversationId) {
          const updatedMessages = [...conv.messages, message];

          // Update title if it's the first user message
          let updatedTitle = conv.title;
          if (conv.messages.length === 1 && message.role === 'user') {
            updatedTitle = message.content.substring(0, 30) + (message.content.length > 30 ? '...' : '');
          }

          return {
            ...conv,
            messages: updatedMessages,
            title: updatedTitle,
          };
        }
        return conv;
      });

      return {
        ...prev,
        conversations: updatedConversations,
      };
    });
  };

  const generateResponse = async (userInput: string, context: Omit<Message, 'id' | 'timestamp'>[]): Promise<string> => {
    try {
      // Prepare the messages for the AI service, including context
      const messagesWithContext = [...context, { content: userInput, role: 'user' as const }];

      // Call the AI service with the context and system prompt
      const response = await getAICompletion(messagesWithContext, SYSTEM_PROMPT);
      return response;
    } catch (error) {
      console.error('Error generating AI response:', error);
      return "Sorry, I encountered an error processing your request. Could you please try again?";
    }
  };

  const sendMessage = async (content: string) => {
    if (!content.trim() || state.isLoading) return;

    // Get the current conversation to use as context
    const currentConversation = getCurrentConversation();
    if (!currentConversation) {
      console.error('No current conversation found');
      return;
    }

    // Add user message to conversation
    addMessage({ content, role: 'user' });

    // Set loading states
    setState(prev => ({ ...prev, isLoading: true, isTyping: true }));

    try {
      // Prepare context for the AI (all messages except the one we just added)
      const context = currentConversation.messages.map(msg => ({
        content: msg.content,
        role: msg.role
      }));

      // Generate AI response with full conversation context
      const aiResponse = await generateResponse(content, context);

      // Add AI response to conversation
      addMessage({ content: aiResponse, role: 'assistant' });
    } catch (error) {
      console.error('Error getting AI response:', error);
      addMessage({
        content: "Sorry, I encountered an error processing your request. Could you please try again?",
        role: 'assistant',
      });
    } finally {
      // Reset loading states
      setState(prev => ({ ...prev, isLoading: false, isTyping: false }));
    }
  };

  const actions: AgentActions = {
    addMessage,
    startNewConversation,
    setCurrentConversation,
    sendMessage,
    generateResponse,
  };

  return { state, actions };
};