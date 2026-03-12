import React from 'react'
import HostingSubscriptions from './HostingSubscriptions'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Hosting Manager</h1>
        <p>Управління підписками хостингу</p>
      </header>
      
      <main className="app-content">
        <HostingSubscriptions />
      </main>
    </div>
  )
}

export default App