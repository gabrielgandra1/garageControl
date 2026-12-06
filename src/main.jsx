import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ReservaProvider } from './viewmodels/ReservaContext';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ReservaProvider>
        <App />
      </ReservaProvider>
    </BrowserRouter>
  </StrictMode>
);
