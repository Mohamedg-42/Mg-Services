import type { CSSProperties } from "react";
import { businessInfo, getWhatsAppUrl, processSteps } from "../data";
import { Icon } from "./Icon";

export function About() {
  const phoneHref = `tel:${businessInfo.phone.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <section
        className="section section--surface"
        id="apropos"
        aria-labelledby="about-title"
      >
        <div className="container">
          <div className="section-header" data-reveal>
            <h2 id="about-title">Déroulement d'une intervention</h2>
            <p>
              Chaque prestation à Abidjan est définie à l'avance selon le lieu,
              la surface et les travaux à effectuer.
            </p>
          </div>

          <ol className="steps-row">
            {processSteps.map((item, index) => (
              <li
                className="step-item"
                key={item.step}
                data-reveal
                style={
                  {
                    "--reveal-delay": `${index * 110}ms`,
                  } as CSSProperties
                }
              >
                <span className="step-line" aria-hidden="true" />
                <span className="step-index" aria-hidden="true">
                  0{item.step}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta-section" aria-label="Demande de devis">
        <div className="container">
          <div className="cta-card" data-reveal>
            <div className="cta-copy">
              <h2>Demander un devis à Abidjan</h2>
              <p>
                Appelez le {businessInfo.phone} ou envoyez votre demande sur
                WhatsApp en précisant la prestation souhaitée.
              </p>
            </div>
            <div className="cta-actions">
              {businessInfo.phone && (
                <a className="btn btn--emerald" href={phoneHref}>
                  <Icon name="phone" size={17} />
                  {businessInfo.phone}
                </a>
              )}
              <a
                className="btn btn--outline-light"
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="whatsapp" size={17} />
                Devis sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
