import React, { useState, useEffect } from "react";
import axios from "axios";

// Defina a URL base da API fora do componente ou dentro do useEffect
// O padrão é que a variável de ambiente REACT_APP_API_URL já contenha a URL base.
const API_BASE_URL = process.env.REACT_APP_API_URL;

function Api() {
  // 1. Unificação de Estado: Use um único objeto para dados complexos
  const [pageData, setPageData] = useState({ 
    message: null, 
    secoes: [] 
  });
  
  // 2. Simplificação do Estado de UI:
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 3. Função única para buscar todos os dados
    const fetchAllData = async () => {
      // Use um array de promessas para disparar as duas requisições simultaneamente
      const requests = [
        axios.get(API_BASE_URL), // Requisição da mensagem (root URL)
        axios.get(`${API_BASE_URL}/sections`), // Requisição das seções
      ];

      try {
        const [messageResponse, sectionsResponse] = await axios.all(requests);

        // Atualiza o estado com ambos os conjuntos de dados
        setPageData({
          message: messageResponse.data.message,
          secoes: sectionsResponse.data,
        });
        setError(null);

      } catch (err) {
        console.error("Erro na busca de dados da página:", err);
        setError("Não foi possível carregar o conteúdo. Tente novamente.");
        
        // Mantém os dados como estavam em caso de falha
        setPageData({ message: null, secoes: [] }); 

      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // 4. Estrutura de Retorno Limpa (Early Return)
  if (loading) return <p>Carregando conteúdo...</p>;
  
  if (error) {
    return (
      <div style={{ color: "red", padding: '20px' }}>
        <h2>Erro ao carregar!</h2>
        <p>{error}</p>
      </div>
    );
  }

  // 5. Destructuring para clareza
  const { message, secoes } = pageData;

  return (
    <div className="conteudo-pagina">
      <div className="message-container">
        <h1>Dados da API Node.js:</h1>
        {/* Renderiza a mensagem, se existir */}
        <p>Mensagem: {message || 'Nenhuma mensagem disponível'}</p> 
      </div>
      
      {/* Verifica se há seções antes de renderizar o título */}
      {secoes.length > 0 && <h2>Conteúdo Dinâmico da Página</h2>}

      {/* Mapeia o ARRAY de seções */}
      {secoes.map((secao) => (
        <section key={secao._id} className="secao-container">
          <h3>{secao.titulo}</h3>

          <div className="cards-grid">
            {/* Mapeia o ARRAY de cards DENTRO de cada seção */}
            {secao.cards && secao.cards.map((card) => ( // Garante que 'cards' existe
              <div key={card._id} className="card-item">
                <h4>{card.titulo}</h4>
                <p>{card.conteudo}</p>
              </div>
            ))}
          </div>
          
          <hr />
        </section>
      ))}
    </div>
  );
}

export default Api;