import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import App from './App.jsx';
import { CLERK_KEY } from './lib/auth.js';
import './styles/tokens.css';
import './styles/base.css';
import './styles/styles.css';

document.documentElement.classList.add('js');
const appearance = { variables: { colorPrimary: 'var(--color-accent)', colorPrimaryForeground: 'var(--color-accent-ink)', colorBackground: 'var(--color-paper-2)', colorForeground: 'var(--color-ink)', colorMutedForeground: 'var(--color-muted)', colorInput: 'var(--color-paper)', colorInputForeground: 'var(--color-ink)', colorNeutral: 'var(--color-ink)' } };
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {CLERK_KEY ? <ClerkProvider publishableKey={CLERK_KEY} appearance={appearance} afterSignOutUrl="./"><App /></ClerkProvider> : <App />}
  </StrictMode>,
);
