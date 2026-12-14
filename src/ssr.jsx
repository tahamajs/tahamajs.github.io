import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

export function renderApp(initialData) {
  return renderToString(
    <ThemeProvider>
      <App initialData={initialData} />
    </ThemeProvider>
  );
}
