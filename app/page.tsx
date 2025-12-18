'use client'

import { useRef, useEffect, useState } from 'react'
import { Send, Bot, User, Zap } from 'lucide-react'
import { useAgent } from './context/AgentContext'

export default function Home() {
  const { state, actions } = useAgent()
  const { conversations, currentConversationId, isLoading, isTyping } = state
  const { sendMessage, startNewConversation, setCurrentConversation } = actions

  const [searchTerm, setSearchTerm] = useState('')

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Filter conversations based on search term
  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.messages.some(msg =>
      msg.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom()
  }, [conversations, currentConversationId])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const form = e.currentTarget as HTMLFormElement;
    const input = form.querySelector('input[type="text"]') as HTMLInputElement;

    if (!input?.value.trim() || isLoading) return

    await sendMessage(input.value)
    input.value = ''
  }

  const currentConversation = conversations.find(conv => conv.id === currentConversationId) || null

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-background-light to-blue-50 dark:from-background-dark dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-sm p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-primary rounded-xl shadow-lg">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">AI Agent Assistant</h1>
            <p className="text-sm text-text-secondary dark:text-text-secondary-light flex items-center">
              <span className="flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online & Ready
            </p>
          </div>
        </div>
        <button
          onClick={startNewConversation}
          className="flex items-center space-x-1 bg-gradient-primary hover:shadow-glow text-white px-4 py-2 rounded-xl transition-all duration-200 transform hover:scale-105"
        >
          <Zap className="h-4 w-4" />
          <span>New Chat</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - conversation history with search */}
        <div className="hidden md:block w-72 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-r border-gray-200 dark:border-gray-700 p-4 space-y-4">
          <div className="mb-2">
            <h2 className="font-bold text-lg text-text-primary dark:text-text-primary-light mb-3">Conversations</h2>
            <button
              onClick={startNewConversation}
              className="w-full flex items-center justify-center space-x-1 bg-gradient-primary hover:shadow-glow text-white px-4 py-2.5 rounded-xl transition-all duration-200 transform hover:scale-[1.02]"
            >
              <Zap className="h-4 w-4" />
              <span className="font-medium">New Chat</span>
            </button>
          </div>

          {/* Search input for conversations */}
          <div>
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 text-text-primary dark:text-text-primary-light shadow-sm"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
            />
          </div>

          <div className="space-y-2 max-h-[calc(100vh-240px)] overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  conversation.id === currentConversationId
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'hover:bg-gray-100/50 dark:hover:bg-gray-700/50 text-text-primary dark:text-text-primary-light'
                } transform hover:scale-[1.02]`}
                onClick={() => setCurrentConversation(conversation.id)}
              >
                <div className="font-medium truncate text-sm">{conversation.title}</div>
                <div className="text-xs opacity-75 mt-1">
                  {new Date(conversation.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {currentConversation ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <div className="max-w-3xl mx-auto space-y-6">
                  {currentConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} fade-in`}
                    >
                      <div
                        className={`max-w-[85%] md:max-w-[80%] rounded-2xl p-5 shadow-lg ${
                          message.role === 'user'
                            ? 'bg-gradient-primary text-white rounded-br-none'
                            : 'bg-gradient-card dark:bg-gray-700/50 text-text-primary dark:text-text-primary-light rounded-bl-none'
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          {message.role === 'assistant' && (
                            <div className="p-1.5 bg-primary-500 rounded-lg">
                              <Bot className="h-4 w-4 text-white" />
                            </div>
                          )}
                          <div className="flex-1">
                            {message.content.split('\n').map((paragraph, idx) => (
                              <p key={idx} className="mb-3 last:mb-0 leading-relaxed">{paragraph}</p>
                            ))}
                          </div>
                          {message.role === 'user' && (
                            <div className="p-1.5 bg-white/20 rounded-lg">
                              <User className="h-4 w-4 text-white" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start fade-in">
                      <div className="bg-gradient-card dark:bg-gray-700/50 text-text-primary dark:text-text-primary-light rounded-2xl rounded-bl-none p-5 max-w-[80%] shadow-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-1.5 bg-primary-500 rounded-lg">
                            <Bot className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex space-x-1.5">
                            <div className="h-2 w-2 bg-text-secondary dark:bg-text-secondary-light rounded-full animate-bounce"></div>
                            <div className="h-2 w-2 bg-text-secondary dark:bg-text-secondary-light rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="h-2 w-2 bg-text-secondary dark:bg-text-secondary-light rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-4 shadow-lg">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
                  <div className="flex space-x-3">
                    <input
                      type="text"
                      placeholder="Message AI Assistant..."
                      className="flex-1 border border-gray-300 dark:border-gray-600 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white/80 dark:bg-gray-700/80 text-text-primary dark:text-text-primary-light shadow-sm transition-all duration-200"
                      disabled={isLoading}
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className={`p-4 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-200 ${
                        !isLoading
                          ? 'bg-gradient-primary text-white hover:shadow-glow transform hover:scale-105'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="text-xs text-center text-text-secondary dark:text-text-secondary-light mt-3">
                    AI Assistant may produce inaccurate information. Verify important details.
                  </p>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="mb-6 p-4 bg-gradient-primary rounded-2xl shadow-lg animate-float">
                <Bot className="h-12 w-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-text-primary dark:text-text-primary-light mb-2">
                Welcome to AI Agent Assistant
              </h2>
              <p className="text-text-secondary dark:text-text-secondary-light mb-6 max-w-md">
                Start a conversation, ask questions, or request code examples. I'm here to help with your programming and technology needs.
              </p>
              <button
                onClick={startNewConversation}
                className="flex items-center space-x-2 bg-gradient-primary hover:shadow-glow text-white px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
              >
                <Zap className="h-5 w-5" />
                <span>Start New Conversation</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}