/*import React, { useEffect, useState } from "react";
import { fetchSections, fetchCards } from "../utils/api";

function AppSections() {
  const [sections, setSections] = useState([]);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const [sectionsData, cardsData] = await Promise.all([
        fetchSections(),
        fetchCards(),
      ]);
      setSections(sectionsData);
      setCards(cardsData);
      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      {sections.map((section) => {
        const cardsInSection = cards.filter(
          (card) => card.sections?.id === section.id
        );

        return (
          <section id={`${section.Name.replace(/\s+/g, "-").toLowerCase()}`} key={section.id}>
            <h2>{section.Name}</h2>
            <div className="carousel-container">
              <div className="carousel-track">
                {cardsInSection.map((card) => (
                  <div
                    className={`card ${section.Name === "Favoritos" ? "favorito" : ""}`}
                    key={card.id}
                  >
                    <h3 className="title">{card.Title}</h3>
                    <img src={card.Image?.url} alt={card.Title} loading="lazy" className="img" />
                    <span className="description">{card.Description}</span>
                    <p className="price"><strong>Preço:</strong> R$ {card.Price}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default AppSections;
*/