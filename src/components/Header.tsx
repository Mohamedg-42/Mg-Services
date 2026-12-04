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
      <svg
        className="brand-logo"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 10C0 4.477 4.477 0 10 0H32L40 8V30C40 35.523 35.523 40 30 40H10C4.477 40 0 35.523 0 30V10Z"
          fill="#0C141D"
        />
        <path
          d="M8.5 27V13H12.2L16 19.6L19.8 13H23.5V27H20.1V18.8L16.7 24.4H15.3L11.9 18.8V27H8.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M31.5 16.5C30.4 15.6 29.2 15.2 27.9 15.2C25.5 15.2 23.8 17 23.8 20C23.8 23 25.5 24.7 28 24.7C29.4 24.7 30.5 24.2 31.1 23.4V21.3H27.7V18.8H34.2V24.6C32.8 26.3 30.6 27.3 27.8 27.3C23.5 27.3 20.4 24.4 20.4 20C20.4 15.6 23.5 12.7 27.9 12.7C30.3 12.7 32.3 13.5 33.7 14.9L31.5 16.5Z"
          fill="#34D399"
        />
        <path d="M32 0L40 8H32V0Z" fill="#059669" />
      </svg>
      <span className="brand-name">
        <strong>{businessInfo.name}</strong>
        <small>{businessInfo.tagline}</small>
      </span>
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
