import { useState } from "react";
import { getWhatsAppUrl, services } from "../data";
import { Icon } from "./Icon";

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header" data-reveal>
          <h2 id="services-title">Nos prestations à Abidjan</h2>
          <p>
            Cliquez sur la prestation de votre choix pour demander votre devis
            directement sur WhatsApp.
          </p>
        </div>

        <div className="expand-grid" data-reveal>
          {services.map((service, index) => {
            const isActive = service.id === activeId;
            return (
              <a
                key={service.id}
                className={`expand-card${isActive ? " is-active" : ""}`}
                href={getWhatsAppUrl(
                  `Bonjour MG SERVICES, je souhaite un devis pour : ${service.title}.`,
                )}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActiveId(service.id)}
                onFocus={() => setActiveId(service.id)}
                aria-label={`${service.title}, demander un devis sur WhatsApp`}
              >
                <img
                  className="expand-img"
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                />
                <div className="expand-overlay" aria-hidden="true" />

                <div className="expand-top">
                  <span className="expand-badge">
                    <Icon name={service.icon} size={16} />
                    <span>0{index + 1}</span>
                  </span>
                </div>

                <div className="expand-content">
                  <h3>{service.title}</h3>

                  <div className="expand-details">
                    <p className="expand-summary">{service.summary}</p>
                    <ul className="expand-list">
                      {service.items.map((item) => (
                        <li key={item}>
                          <Icon name="check" size={15} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="btn btn--emerald expand-cta">
                      <Icon name="whatsapp" size={16} />
                      Demander un devis
                      <Icon className="btn-arrow" name="arrow" size={15} />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
