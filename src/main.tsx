import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { registerServiceWorker, setupInstallPrompt } from "./lib/pwa";

// Initialize PWA features
registerServiceWorker().catch((error) => {
  console.error("Failed to register service worker:", error);
});

setupInstallPrompt();

createRoot(document.getElementById("root")!).render(<App />);
