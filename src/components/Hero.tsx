import { useEffect, useState } from "react";
import { businessInfo, getWhatsAppUrl } from "../data";
import { Icon } from "./Icon";

const heroSlides = [
  {
    src: "/images/hero-abidjan.jpg",
    alt: "Salon d'une maison entretenue à Abidjan",
  },
  {
    src: "/images/service-mobilier.jpg",
    alt: "Nettoyage d'un canapé en tissu par injection-extraction",
  },
  {
    src: "/images/service-locaux.jpg",
    alt: "Bureaux et espace d'accueil nettoyés à Abidjan",
  },
  {
    src: "/images/service-parcelles.jpg",
    alt: "Débroussaillage et entretien d'une parcelle à Abidjan",
  },
  {
    src: "/images/service-peinture.jpg",
    alt: "Application de peinture murale intérieure au rouleau",
  },
];

const marqueeItems = [
  "Cocody",
  "Nettoyage de mobilier",
  "Riviera",
  "Maisons et bureaux",
  "Marcory",
  "Zone 4",
  "Entretien de parcelles",
  "Plateau",
  "Peinture et finitions",
  "Angré",
  "Bingerville",
  "Yopougon",
];

export default function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const phoneHref = `tel:${businessInfo.phone.replace(/[^\d+]/g, "")}`;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero-wrap" id="accueil" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero-frame">
            <div className="hero-bg-parallax" aria-hidden="true">
              {heroSlides.map((slide, index) => (
                <img
                  key={slide.src}
                  className={`hero-bg${index === slideIndex ? " is-active" : ""}`}
                  src={slide.src}
                  alt={slide.alt}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              ))}
            </div>
            <div className="hero-overlay" aria-hidden="true" />

            <div className="hero-content">
              <h1 id="hero-title">
                <span className="hero-line">
                  <span>Nettoyage, entretien</span>
                </span>
                <span className="hero-line">
                  <span>et peinture à Abidjan</span>
                </span>
              </h1>
              <p className="hero-lead">
                Nettoyage de canapés et matelas, entretien de maisons et de
                bureaux, débroussaillage de parcelles et travaux de peinture.
                Interventions sur rendez-vous avec devis préalable.
              </p>
              <div className="hero-actions">
                {businessInfo.phone && (
                  <a className="btn btn--emerald" href={phoneHref}>
                    <Icon name="phone" size={17} />
                    {businessInfo.phone}
                  </a>
                )}
                <a
                  className="btn btn--glass-light"
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Icon name="whatsapp" size={17} />
                  Demander un devis
                </a>
              </div>
            </div>

            <ul className="hero-meta" aria-label="Informations principales">
              <li>
                <Icon name="map" size={16} />
                <span>{businessInfo.serviceArea}</span>
              </li>
              <li>
                <Icon name="check" size={16} />
                <span>Mobilier, locaux, parcelles et peinture</span>
              </li>
              <li>
                <Icon name="whatsapp" size={16} />
                <span>Devis gratuit sur WhatsApp</span>
              </li>
              <li>
                <Icon name="phone" size={16} />
                <span>Téléphone : {businessInfo.phone}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Communes d'Abidjan et prestations">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
              {marqueeItems.map((label) => (
                <span className="marquee-item" key={`${dup}-${label}`}>
                  <span className="marquee-dot" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
