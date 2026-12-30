import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  loadActivityData,
  preloadActivityData,
} from './core/hooks/useActivities';
import App, { prepareClassic } from './App';
import siteMetadata from './static/site-metadata';

// Set document title from site metadata
document.title = siteMetadata.siteTitle;

async function start() {
  const root = document.getElementById('root')!;
  if (root.querySelector('#initial-stats')) {
    // Leave the readable overview in place until React can commit the page.
    // On failure the normal Suspense/error boundary handles retry.
    await Promise.all([prepareClassic(), loadActivityData()]).catch(() => {});
  } else {
    preloadActivityData();
  }
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

void start();
