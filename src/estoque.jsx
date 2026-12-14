import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import EstoquePage from './EstoquePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EstoquePage />
  </StrictMode>,
)
