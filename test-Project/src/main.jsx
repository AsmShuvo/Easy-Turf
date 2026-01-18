import React from "react"; // Added this
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const root = createRoot(document.getElementById("root"));
const app = <App />;

root.render(
    <React.StrictMode>{app}</React.StrictMode>
);