import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import HomePage from './pages/home/page';

export function render(): string {
  return renderToString(
    <StrictMode>
      <HomePage />
    </StrictMode>
  );
}

