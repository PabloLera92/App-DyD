import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './i18n/config'; // Initialize i18n before App
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="min-h-screen bg-[#121212] flex items-center justify-center font-serif text-[#D4AF37]">Cargando aventura...</div>}>
      <App />
    </Suspense>
  </React.StrictMode>
);
