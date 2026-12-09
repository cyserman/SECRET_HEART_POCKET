import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { initAuth } from './lib/authBootstrap'
import { seedDefaultHeartPocketStory } from './lib/seedDefaultStories'
import { attachUnloadDebug } from './lib/ui/uiSafety'

// Draw the app right away so it opens even with no signal (car rides, dead zones, bedtime).
// Sign-in and the default story setup run in the background and never block the screen.
function render() {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    console.error("Root element missing; check index.html");
    return;
  }
  rootElement.innerHTML = '';
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

async function startBackgroundServices() {
  try {
    attachUnloadDebug();
    await initAuth();
  } catch (err) {
    console.warn("Sign-in not available yet (offline?):", err);
    return;
  }
  try {
    await seedDefaultHeartPocketStory();
  } catch (err) {
    console.warn("Default story setup skipped:", err);
  }
}

try {
  render();
} catch (err) {
  console.error("Render failed:", err);
  const rootElement = document.getElementById('root');
  if (rootElement) {
    rootElement.innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#1a1a52;color:#fdba74;font-family:system-ui;text-align:center">
      <div><p style="font-size:20px;margin:0 0 8px">Story time is taking a little nap.</p>
      <p style="font-size:15px;color:#cbd5e1;margin:0">Please close the app and open it again.</p></div></div>`;
  }
}
startBackgroundServices();
