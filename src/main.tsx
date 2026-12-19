import { createRoot } from "react-dom/client";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./styles/globals.css";
import App from "./App";
createRoot(document.getElementById("root")!).render(<App />);
