/**
 * AuthContext e AuthProvider
 *
 * Este módulo configura um Contexto React para gerenciar o estado global de autenticação
 * da aplicação (quem está logado).
 *
 * Responsabilidades:
 * 1. Manter o estado 'auth' (boolean) e o status 'loading'.
 * 2. Verificar a autenticação inicial (ao carregar a aplicação).
 * 3. Fornecer 'auth', 'setAuth' e 'loading' para qualquer componente da aplicação.
 */

import React, { createContext, useState, useEffect } from "react";
import { isAuthenticated } from "../services/authService";
import Loading from "../pages/Loading";

/**
 * Cria o objeto Contexto.
 * Componentes podem usar `useContext(AuthContext)` para acessar o valor fornecido.
 */
export const AuthContext = createContext();

/**
 * Componente Provedor de Autenticação (AuthProvider).
 *
 * É o componente "pai" que engloba toda a aplicação e gerencia o estado.
 * @param {object} props - As propriedades do componente.
 * @param {React.ReactNode} props.children - Os componentes filhos (toda a aplicação).
 * @returns {JSX.Element} O Provedor de Contexto.
 */
export const AuthProvider = ({ children }) => {
  // Estado que guarda se o usuário está autenticado (true/false).
  const [auth, setAuth] = useState(false);
  // Estado que indica se a verificação inicial de login já foi concluída.
  const [loading, setLoading] = useState(true);

  /**
   * Efeito que roda UMA ÚNICA VEZ após o componente montar.
   * Responsável pela checagem inicial de autenticação.
   */
  useEffect(() => {
    // 1. Chama o serviço para verificar o status de login (ex: checa o token JWT).
    const loggedIn = isAuthenticated();

    // 2. Atualiza os estados:
    setAuth(loggedIn);
    // Marca o carregamento como concluído, permitindo a renderização do conteúdo.
    setLoading(false);

    // O array de dependências vazio ([]) garante que este efeito rode apenas na montagem.
  }, []);

  // ----------------------------------------------------

  return (
    // <AuthContext.Provider>: Torna os valores (auth, setAuth, loading) acessíveis
    // para qualquer componente descendente.
    <AuthContext.Provider value={{ auth, setAuth, loading }}>
      {/*
        Renderização Condicional:
        1. Se 'loading' for TRUE, exibe o componente <Loading />.
        2. Se 'loading' for FALSE, exibe os componentes filhos (a aplicação em si).
        Isso garante que o usuário só veja a aplicação após a checagem inicial.
      */}
      {!loading ? children : <Loading />}
    </AuthContext.Provider>
  );
};

// NOTA: Adicionar as funções 'login' e 'logout' neste provedor para centralizar a lógica de autenticação.