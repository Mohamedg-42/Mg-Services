import { businessInfo, galleryItems, getWhatsAppUrl } from "../data";
import { Brand } from "./Header";
import { Icon } from "./Icon";

export default function Footer() {
  const phoneHref = `tel:${businessInfo.phone.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <nav className="footer-nav" aria-label="Navigation de pied de page">
            <a href="#services">Prestations</a>
            <a href="#apropos">Notre méthode</a>
            {galleryItems.length > 0 && (
              <a href="#realisations">Réalisations</a>
            )}
            <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {businessInfo.phone && (
              <a href={phoneHref}>{businessInfo.phone}</a>
            )}
          </nav>
          <span className="footer-copy">
            © {new Date().getFullYear()} {businessInfo.name}, Abidjan
          </span>
        </div>
      </footer>

      <div className="mobile-bar" role="region" aria-label="Contact rapide">
        <a className="mobile-bar-call" href={phoneHref}>
          <Icon name="phone" size={17} />
          <span>Appeler</span>
        </a>
        <a
          className="mobile-bar-wa"
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="whatsapp" size={17} />
          <span>Devis WhatsApp</span>
        </a>
      </div>
    </>
  );
}
