import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./studio.css";
import "./case-study.css";
import "./case-brief.css";

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
