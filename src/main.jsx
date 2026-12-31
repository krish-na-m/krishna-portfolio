import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Global styles come first, so a component's own CSS can override them
import './styles/variables.css'
import './styles/base.css'
import './styles/shared.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
