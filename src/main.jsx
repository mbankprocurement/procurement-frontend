import React from "react";
import ReactDOM from "react-dom/client";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import App from "./app/App";
import "./index.css";
import AppProviders from "@/app/providers/AppProviders";

// Event listener for handling dynamic import errors
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  console.error("Dynamic import failed:", event.payload);
  window.location.reload();
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TooltipProvider>
      <AppProviders>
        <App />
        <Toaster />
      </AppProviders>
    </TooltipProvider>
  </React.StrictMode>,
);
