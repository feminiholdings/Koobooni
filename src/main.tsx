import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

const isExtensionError = (value: unknown) => {
  const text = value instanceof Error ? `${value.message}\n${value.stack || ''}` : String(value || '');
  return text.includes('chrome-extension://') || text.includes('moz-extension://');
};

window.addEventListener(
  'error',
  (event) => {
    if (
      event.filename?.startsWith('chrome-extension://') ||
      event.filename?.startsWith('moz-extension://') ||
      isExtensionError(event.error)
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

window.addEventListener(
  'unhandledrejection',
  (event) => {
    if (isExtensionError(event.reason)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);

createRoot(document.getElementById('root')!).render(<App />);
