/**
 * Componente de Rota Privada (PrivateRoute).
 *
 * Este HOC (Higher-Order Component) é usado para proteger rotas.
 * Ele verifica o status de autenticação do usuário. Se o usuário estiver
 * logado, renderiza o componente filho (`children`). Caso contrário,
 * redireciona o usuário para a tela de login.
 *
 * @param {object} props - As propriedades do componente.
 * @param {React.ReactNode} props.children - O componente/rota que será renderizado se o usuário estiver autenticado.
 * @returns {JSX.Element} O componente filho ou um redirecionamento.
 */
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {
  // Desestrutura o estado de autenticação e o status de carregamento do contexto.
  const { auth, loading } = useContext(AuthContext);

  // --- Lógica de Verificação de Estado ---

  // 1. Enquanto estiver carregando exibe uma mensagem temporária. Isso evita que a página pisque (Flicker) antes de redirecionar.
  if (loading) {
    return <div>Verificando autenticação...</div>;
  }

  // 2. Verifica o status de autenticação (auth).
  // Se 'auth' for verdadeiro (usuário logado), renderiza o componente filho (a rota protegida).
  // Se 'auth' for falso, redireciona o usuário para a rota '/login'.
  return auth ? children : <Navigate to="/login" />;
};

export default PrivateRoute;