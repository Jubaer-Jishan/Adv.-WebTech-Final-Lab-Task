import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StudentProvider from './context/StudentContext.jsx'
import ThemeProvider from './context/ThemeContext.jsx'
import './index.css'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <StudentProvider>
        <App />
      </StudentProvider>
    </ThemeProvider>
  </StrictMode>,
)
