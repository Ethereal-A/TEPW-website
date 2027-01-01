import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Analytics} from '@vercel/analytics/react';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {/* Visitor counts. Only on the live domain, so previews don't skew them. */}
    {window.location.hostname.endsWith('txexpresspw.com') && <Analytics />}
  </StrictMode>,
);
