import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@/app/app';
import './shared/styles/typography.css';
import './shared/styles/radius.css';
import './shared/styles/spacing.css';
import './shared/styles/colors.css';
import './shared/styles/button.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
