import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

const container = document.getElementById("root");
if (container) {
  if (import.meta.env.DEV) createRoot(container).render(<App />);
  else hydrateRoot(container, <App />);
}
