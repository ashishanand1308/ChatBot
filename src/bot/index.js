import React from "react";
import { createRoot } from "react-dom/client";
import App from "../app";
import "../styles/tailwind.css"; // Adjust path if needed

const root = createRoot(document.getElementById("root"));
root.render(<App />);