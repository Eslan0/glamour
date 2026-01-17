import React, { useState, useEffect } from "react";
import axios from 'axios'; // Importe o axios

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const API_URL = process.env.REACT_APP_API_URL;
    
    axios.get(API_URL)
    .then(response => {
      setProduct(response.data.message);
      setError(null);
    })
    .catch(err => {
        setError(err.message);
        setProduct(null);
      })
      .finally(() => {
        setLoading(false);
      });
    }, []);
    
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;
    
    return (
      <div className="App">
      <h1>Dados da API Node.js:</h1>
      <p>Mensagem: {product}</p>
    </div>
    );
  }
  
  export default ProductDetails;