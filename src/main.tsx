
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./theme.css";

import {
  initGA,
  AnalyticsTracker,
} from "./analytics/googleAnalytics";

// Initialize Google Analytics
initGA();

const container = document.getElementById("root")!;

const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AnalyticsTracker />
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Preserve existing SSR hydration support
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
