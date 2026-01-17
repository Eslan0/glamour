/**
 * Componente principal da aplicação (App).
 *
 * É responsável por configurar o roteamento de páginas (SPA - Single Page Application)
 * utilizando o 'react-router-dom'.
 *
 * @returns {JSX.Element} A estrutura de roteamento da aplicação.
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProductDetails from "./pages/ProductDetails";
import PrivateRoute from "./routes/PrivateRoute";
import NotFound from "./pages/NotFound";
import Api from "./pages/Api";
import "./style/App.css";

function App() {
  return (
    <Router>
      {/* <Routes>: Contêiner onde todas as rotas (URLs) são definidas. */}
      <Routes>
        {/* Rota Principal (Home Page) path="/": URL base da aplicação. */}
        <Route path="/" element={<Home />} />
        {/* Rota de Login (Login Page) path="/login": URL de login. */}
        <Route path="/login" element={<Login />} />
        {/* Rota de Registro (Register Page) path="/register": URL de registro. */}
        <Route path="/register" element={
          // Rota privada para a página de registro.
          <PrivateRoute>
            <Register />
          </PrivateRoute>
        } />
        <Route path="/product/:id" element={<ProductDetails />} />
        {/* Rota de Dashboard (Dashboard Page) path="/dashboard": URL de dashboard. */}
        <Route path="/dashboard" element={
          // Rota privada para a página de dashboard.
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />

        <Route path="/api" element={<Api />} />
       
        {/*
          Rota 'Catch-all' (404 - Not Found)
          path="*": Corresponde a qualquer URL que não tenha sido mapeada acima.
          **Essa rota deve ser sempre a última a ser declarada.**
        */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

// NOTA: Se a aplicação crescer, considere criar um arquivo de rotas separado
// (ex: 'src/routes.js') para manter este componente App mais limpo.