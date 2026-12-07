import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom';
import { AuthProvider } from './components/Contexts/AuthProvider.jsx';
import App from './App.jsx'

import './assets/fonts/fonts.css'
import './styles/global.css'
import './styles/variable.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
