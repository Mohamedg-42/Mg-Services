import { galleryItems } from "../data";

export default function Gallery() {
  if (galleryItems.length === 0) return null;

  return (
    <section
      className="section section--tinted"
      id="realisations"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="gallery-title">Réalisations récentes</h2>
          <p>Quelques exemples d’interventions avant et après notre passage.</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <article className="gallery-card" key={item.title}>
              <h3>{item.title}</h3>
              <div className="gallery-pair">
                <figure className="gallery-photo">
                  <img
                    src={item.beforeImage}
                    alt={`Avant, ${item.alt}`}
                    loading="lazy"
                  />
                  <figcaption>Avant</figcaption>
                </figure>
                <figure className="gallery-photo">
                  <img
                    src={item.afterImage}
                    alt={`Après, ${item.alt}`}
                    loading="lazy"
                  />
                  <figcaption>Après</figcaption>
                </figure>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
