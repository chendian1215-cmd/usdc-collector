import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Web3Provider } from './lib/wagmi.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Web3Provider>
      <App />
    </Web3Provider>
  </React.StrictMode>
)
