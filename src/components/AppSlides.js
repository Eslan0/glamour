import { useState } from "react";

function AppSlides() {
  const slides = [
    {
      bg: "url('https://res.cloudinary.com/drdm7dp02/image/upload/v1745241613/slide02_kcoxfr.jpg')",
      name: "Glamour Essence",
      description: "Beleza e bem-estar"
    },
    {
      bg: "url('https://res.cloudinary.com/drdm7dp02/image/upload/v1745241613/slide01_xurcf0.jpg')",
      name: "Glamour Cosmetics",
      description: "O novo conceito de beleza feminina"
    },
    {
      bg: "url('https://res.cloudinary.com/drdm7dp02/image/upload/v1745241613/slide03_hftqbv.jpg')",
      name: "Glamour Cosmetics",
      description: "O seu lugar de beleza e cuidados"
    }
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="container">
      <div className="slide">
        {slides.map((slide, i) => (
          <div
            key={i}
            className="item"
            style={{
              background: slide.bg,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              display: i === index ? "block" : "none" // Para apenas o slide atual aparecer
            }}
          >
            <div className="content">
              <div className="name">{slide.name}</div>
              <div className="description">{slide.description}</div>
              <a
                className="link"
                href="https://www.instagram.com/glamo.urcosmeticss/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver mais
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="button">
        <button className="prev" onClick={prevSlide}>
          <ion-icon name="chevron-back"></ion-icon>
        </button>
        <button className="next" onClick={nextSlide}>
          <ion-icon name="chevron-forward"></ion-icon>
        </button>
      </div>
    </section>
  );
}

export default AppSlides;