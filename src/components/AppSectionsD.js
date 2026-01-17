import React from "react";
import "../style/AppSection.scss";

function AppSectionsD() {
  return (
    <div>
      <section id="corpo">
        <h2>Corpo</h2>
        <div className="sections-container">
          <div className="carousel-track">
            <div className="card corpo">
              <img src="https://res.cloudinary.com/drdm7dp02/image/upload/v1745073442/C-A1_eagpht.jpg" alt="Gel Hidratante Babasoul" loading="lazy" className="img" />
              <h3 className="title">Gel Hidratante Babasoul</h3>
              <span className="description">O Kit Banho de Lua oferece uma experiência completa de cuidados com a pele, ideal para o dia a dia.</span>
              <p className="price"><strong>Preço:</strong> R$ 50.20</p>
              <button>Comprar</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AppSectionsD;
