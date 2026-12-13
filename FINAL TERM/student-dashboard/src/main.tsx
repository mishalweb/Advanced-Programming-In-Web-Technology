import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './ThemeContext'
import { StudentProvider } from './StudentContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(

    <StrictMode>

        <ThemeProvider>

            <StudentProvider>

                <App />

            </StudentProvider>

        </ThemeProvider>

    </StrictMode>,
)