import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// It finds the HTML element with id="root" and tells React to take over that area
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />  // This loads everything from App.js
  </React.StrictMode>
);
