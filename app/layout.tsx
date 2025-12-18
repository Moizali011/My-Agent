import './globals.css'
import { Inter } from 'next/font/google'
import { AgentProvider } from './context/AgentContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AI Agent Assistant',
  description: 'An intelligent AI assistant with modern UI',
}

import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AgentProvider>{children}</AgentProvider>
      </body>
    </html>
  )
}