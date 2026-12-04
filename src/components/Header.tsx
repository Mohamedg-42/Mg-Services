import { useEffect, useState } from "react";
import { businessInfo, galleryItems, getWhatsAppUrl } from "../data";
import { Icon } from "./Icon";

export function Brand() {
  return (
    <a
      className="brand"
      href="#accueil"
      aria-label={`${businessInfo.name}, accueil`}
    >
      <img
        className="brand-logo-img"
        src="/logo-horizontal.png"
        alt="MG SERVICES, nettoyage, entretien et peinture"
        width={176}
        height={44}
      />
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Prestations", href: "#services" },
    { label: "Notre méthode", href: "#apropos" },
    ...(galleryItems.length > 0
      ? [{ label: "Réalisations", href: "#realisations" }]
      : []),
  ];

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
        <nav
          id="main-navigation"
          className={`main-nav${open ? " is-open" : ""}`}
          aria-label="Navigation principale"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="btn btn--emerald header-cta"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={16} />
            Devis gratuit
          </a>
        </div>
      </div>
    </header>
  );
}
