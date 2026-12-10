import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("No #root element found in react/index.html");
}

// StrictMode renders everything twice in development, to find side effects
// in render and effects without cleanup. No effect in the real build.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
