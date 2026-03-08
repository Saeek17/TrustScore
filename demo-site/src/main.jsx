import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TrustProvider } from './context/TrustContext'

createRoot(document.getElementById('root')).render(
  <TrustProvider>
    <App />
  </TrustProvider>
)
