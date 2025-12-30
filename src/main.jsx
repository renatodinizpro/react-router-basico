import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Importa o componente que escuta a URL do navegador
import { BrowserRouter } from "react-router-dom";

// Cria a raiz do React e renderiza o App
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Tudo que estiver dentro do BrowserRouter pode usar rotas */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
