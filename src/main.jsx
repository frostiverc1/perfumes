import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClerkProvider } from '@clerk/react';
import App from './App.jsx';
import { CLERK_KEY } from './lib/auth.js';
import './styles/tailwind.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/styles.css';

if (new URLSearchParams(location.search).get('session_id') && !location.hash.startsWith('#/cart')) {
  location.replace(`${location.pathname}${location.search}#/cart`);
}

const appearance = { variables: { colorPrimary: 'var(--color-accent)', colorPrimaryForeground: 'var(--color-accent-ink)', colorBackground: 'var(--color-paper-2)', colorForeground: 'var(--color-ink)', colorMutedForeground: 'var(--color-muted)', colorInput: 'var(--color-paper)', colorInputForeground: 'var(--color-ink)', colorNeutral: 'var(--color-ink)' } };
// Let Clerk move around without a page load, so it can finish signing in on our hash routes.
const go = (method) => (to) => { history[method](null, '', to); window.dispatchEvent(new HashChangeEvent('hashchange')); };

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {CLERK_KEY ? <ClerkProvider publishableKey={CLERK_KEY} appearance={appearance} afterSignOutUrl="./" routerPush={go('pushState')} routerReplace={go('replaceState')}><App /></ClerkProvider> : <App />}
  </StrictMode>,
);
