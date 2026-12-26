import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import SidebarProvider from './context/Sidebarcontext.jsx'
import "./styles/index.css"

createRoot(document.getElementById('root')).render(
  <SidebarProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </SidebarProvider>
  ,
)
