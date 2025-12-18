'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useAgentLogic } from '../hooks/useAgentLogic';

// Define the context type
type AgentContextType = ReturnType<typeof useAgentLogic>;

// Create the context
const AgentContext = createContext<AgentContextType | undefined>(undefined);

// Define provider props
type AgentProviderProps = {
  children: ReactNode;
};

// Create the provider component
export const AgentProvider = ({ children }: AgentProviderProps) => {
  const agentLogic = useAgentLogic();

  return (
    <AgentContext.Provider value={agentLogic}>
      {children}
    </AgentContext.Provider>
  );
};

// Create a custom hook to use the agent context
export const useAgent = (): AgentContextType => {
  const context = useContext(AgentContext);
  if (context === undefined) {
    throw new Error('useAgent must be used within an AgentProvider');
  }
  return context;
};