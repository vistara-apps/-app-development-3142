import React from 'react'
import { MessageSquare } from 'lucide-react'

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-textPrimary">Pixel Pundit</h1>
            </div>
            <nav className="flex items-center space-x-4">
              <span className="text-sm text-textSecondary">Visual feedback, streamlined.</span>
            </nav>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}

export default AppShell