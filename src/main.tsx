import React from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import TerraGenV5 from './components/TerraGenV5';
import './styles/tailwind.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TerraGenV5 />
    <Analytics />
  </React.StrictMode>
);
