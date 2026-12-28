/* Keep package versions aligned with installed dependencies; check with npm ls if needed */
import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import { initMetaPixel } from './lib/tracking';

initMetaPixel();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
