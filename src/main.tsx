import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'dynaura/styles-no-font.css'
import App from './App.tsx'
import { warmCargoShipCache } from './services/heavyAssetCache'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const warmHeavyAssets = () => {
  const idleWindow = window as Window & {
    requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  };
  if (idleWindow.requestIdleCallback) {
    idleWindow.requestIdleCallback(warmCargoShipCache, { timeout: 2500 });
  } else {
    window.setTimeout(warmCargoShipCache, 1200);
  }
};

if (document.readyState === 'complete') warmHeavyAssets();
else window.addEventListener('load', warmHeavyAssets, { once: true });
