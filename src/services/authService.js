/**
 * Módulo de Serviços de Autenticação (authService).
 *
 * Este módulo centraliza todas as interações com a API relacionadas a:
 * - Login (Entrada de usuário)
 * - Register (Registro de novo usuário)
 * - Gerenciamento e verificação do Token de Autenticação (JWT).
 */
import axios from "axios";

const API_URL = process.env.REACT_APP_API_AUTH || 'http://localhost:5000';

/**
 * Realiza o processo de Login (autenticação).
 *
 * @param {string} email - E-mail do usuário.
 * @param {string} password - Senha do usuário.
 * @returns {Promise<object>} Os dados de resposta da API (incluindo o token).
 */

export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });

    // Armazena o token JWT recebido no armazenamento local do navegador (localStorage)
    // para manter a sessão do usuário.
    localStorage.setItem("token", response.data.token);
    return response.data;
  } catch (error) {
    console.error("Erro ao fazer login", error);
    throw error;
  }
};

/**
 * Realiza o processo de Registro (criação de novo usuário).
 *
 * @param {string} username - Nome de usuário.
 * @param {string} email - E-mail do novo usuário.
 * @param {string} password - Senha do novo usuário.
 * @returns {Promise<object>} Os dados de resposta da API.
 */
export const register = async (username, email, password) => {
  try {
    const response = await axios.post(`${API_URL}/register`, { username, email, password });
    return response.data;
  } catch (error) {
    console.error("Erro ao registrar", error);
    throw error;
  }
};

// --- Funções de Gerenciamento Local do Token ---

/**
 * Verifica se o usuário está autenticado.
 *
 * @returns {boolean} Retorna true se um token for encontrado no localStorage, caso contrário, false.
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem("token");
  // O '!!' converte o valor em booleano: 'null' ou 'undefined' vira false, string (token) vira true.
  return !!token;
};

/**
 * Encerra a sessão do usuário.
 *
 * Remove o token de autenticação do localStorage.
 */
export const logout = () => {
  localStorage.removeItem("token");
  // OBSERVAÇÃO: Em aplicações mais complexas, pode ser necessário recarregar a página
  // ou limpar outros caches (ex: Redux store, Apollo cache) após o logout.
};