import React from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { ChatProvider } from './contexts/ChatContext'
import AppRoutes from './routes/AppRoutes'
import "leaflet/dist/leaflet.css"

function App() {
  return (
    <AuthProvider>
      <ChatProvider>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </ChatProvider>
    </AuthProvider>
  )
}

export default App
