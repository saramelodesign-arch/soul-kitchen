import React from 'react';
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { AuthProvider } from './contexts/AuthContext.jsx';//Aqui estou a trazer o componente que criei, ele vai ser o pai global da app

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider> {/*Toda a minha app pode usar login/logout/register e saber que user está autenticado */}
    <App />
    </AuthProvider>
  </React.StrictMode>,
)
