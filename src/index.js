/**
 * Ponto de entrada (Entry Point) da Aplicação React.
 *
 * Este arquivo é responsável por:
 * 1. Importar as dependências e estilos globais.
 * 2. Configurar o React DOM para renderizar o componente principal.
 *
 * @file Contém a lógica de inicialização da aplicação.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

// 1. Localiza o elemento 'root' no HTML (geralmente em public/index.html).
// Este é o container onde toda a aplicação React será injetada.
const root = ReactDOM.createRoot(document.getElementById("root"));

// 2. Renderiza a aplicação no container 'root'.
root.render(
  // <React.StrictMode> é um componente que ativa verificações adicionais
  // e avisos para problemas potenciais durante o desenvolvimento.
  <React.StrictMode>
      <AuthProvider>
        <App />
      </AuthProvider>
  </React.StrictMode>
);

// NOTA: Se a aplicação crescer, usar 'React.lazy' e 'Suspense'
// para fazer o Code Splitting e melhorar o tempo de carregamento inicial.