/**
 * Nirvaha - Mental Wellness Platform
 * 
 * Main entry point for the React application.
 * 
 * This file initializes the React application and renders it to the DOM.
 * The app includes:
 * - Landing page with community features
 * - User authentication and role-based access
 * - Dashboard for doctors and HR professionals
 * - Admin panel for platform management
 * - Various wellness services (meditation, therapy, etc.)
 * 
 * @author Nirvaha Development Team
 * @version 1.0.0
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './index.css';

// Get the root element from the DOM
const rootElement = document.getElementById('root');

// Ensure the root element exists
if (!rootElement) {
  throw new Error('Root element not found. Please ensure there is a div with id="root" in your HTML.');
}

// Create React root and render the application
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);
