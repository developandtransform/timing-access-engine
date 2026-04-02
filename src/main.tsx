import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;
// Clear any pre-rendered HTML to avoid hydration mismatches
container.innerHTML = "";
createRoot(container).render(<App />);
