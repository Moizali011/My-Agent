# AI Agent Assistant

A fully functional AI Agent with a clean, modern, professional UI built with React, Next.js, and Tailwind CSS.

## Features

- **Intelligent Assistant**: Behaves like an intelligent human expert, not a chatbot toy
- **Natural Language Understanding**: Processes user intent clearly
- **Structured Responses**: Provides accurate, step-by-step answers
- **Context Memory**: Remembers conversation history and references previous parts
- **Task Execution Logic**: Modular agent architecture ready for future RAG/tools integration
- **Modern UI**: Clean, professional SaaS-style interface with dark/light themes
- **Error Handling**: Graceful error handling with user-friendly messages
- **Responsive Design**: Works well on desktop and mobile devices

## Tech Stack

- **Frontend**: React/Next.js 14
- **Styling**: Tailwind CSS
- **State Management**: React Context API and custom hooks
- **Icons**: Lucide React
- **Type Safety**: TypeScript

## Architecture

### Components Structure

```
app/
├── context/
│   └── AgentContext.tsx          # Context provider for agent state
├── hooks/
│   └── useAgentLogic.ts           # Custom hook with agent logic
├── services/
│   └── ai-service.ts              # AI API integration service
├── globals.css                    # Global styles
├── layout.tsx                     # Root layout with context provider
└── page.tsx                       # Main chat interface
```

### Key Files

- **system-prompt.md**: Defines the AI agent's behavior and personality
- **useAgentLogic.ts**: Contains the core logic for managing conversations, messages, and AI interactions
- **AgentContext.tsx**: Provides agent state and actions throughout the app
- **ai-service.ts**: Handles communication with AI APIs (currently mocked)
- **page.tsx**: Main UI component with chat interface

### Agent Logic Flow

1. **Initialization**: Creates a new conversation with a welcome message
2. **Message Handling**:
   - User types and submits a message
   - Message is added to the current conversation
   - Full conversation context is sent to the AI service
   - AI response is generated considering the entire conversation history
   - Response is added to the conversation
3. **Context Memory**: The agent considers the entire conversation history when generating responses
4. **State Management**: All conversations and messages are managed in a global state

### UI/UX Design

- **Modern SaaS-style interface** with clean, minimal layout
- **Professional typography** using Inter font family
- **Soft gradient and dark/light themes** with blue/purple accents
- **Rounded cards and smooth spacing** for a polished look
- **Chat bubbles** with clear distinction between user and agent
- **Typing indicator animation** for better user experience
- **Scrollable chat history** with auto-scroll to latest message
- **Fixed input area** at the bottom for easy access
- **Subtle micro-animations** for hover states and loading

## Setup and Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Visit `http://localhost:3000` in your browser

## Configuration

### Environment Variables

To connect to a real AI service, create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

### System Prompt

The agent's behavior is defined in `system-prompt.md`. You can customize the agent's personality and capabilities by modifying this file.

## Extending the Agent

### Adding Real AI API Integration

To connect to a real AI service, update the `callAI` function in `services/ai-service.ts`:

```typescript
export const callAI = async (request: AIRequest): Promise<AIResponse> => {
  // Replace this mock implementation with actual API call
  // For example, with OpenAI:
  // const response = await openai.chat.completions.create({
  //   model: "gpt-4",
  //   messages: [
  //     { role: "system", content: request.systemPrompt },
  //     ...request.messages.map(msg => ({ role: msg.role, content: msg.content }))
  //   ]
  // });
  // return { content: response.choices[0].message.content, ... };
};
```

### Adding Tools and RAG

The architecture is designed to support future RAG (Retrieval Augmented Generation) and tool integration:

1. Add new services in the `services/` directory
2. Extend the `useAgentLogic` hook to handle new capabilities
3. Update the system prompt to include instructions for using tools

## Error Handling

The application includes comprehensive error handling:

- Network errors when calling the AI service
- Invalid responses from the AI
- Client-side validation of user inputs
- Graceful degradation when services are unavailable

## Performance

- Optimized rendering with React's virtual DOM
- Efficient state management preventing unnecessary re-renders
- Lazy loading for components when needed
- Proper cleanup of effects and event listeners

## Future Enhancements

- Authentication and user accounts
- Conversation export/import functionality
- Integration with vector databases for RAG
- Advanced tool usage capabilities
- Multi-modal support (images, documents)
- Voice input/output capabilities