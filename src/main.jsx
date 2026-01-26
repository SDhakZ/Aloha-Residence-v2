import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ImageKitProvider } from "@imagekit/react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ImageKitProvider urlEndpoint="https://ik.imagekit.io/mdyfxguru">
        <App />
      </ImageKitProvider>
    </BrowserRouter>
  </StrictMode>,
);
