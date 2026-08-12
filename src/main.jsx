import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import GlobalProvider from "./Context/GlobalState.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router basename="/Market_Store">
      <GlobalProvider>
        <App />
      </GlobalProvider>
    </Router>
  </StrictMode>
);