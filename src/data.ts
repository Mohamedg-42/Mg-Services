export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
  icon: "sofa" | "home" | "leaf" | "paint";
}

export interface GalleryItem {
  title: string;
  beforeImage: string;
  afterImage: string;
  alt: string;
}

export const businessInfo = {
  name: "MG SERVICES",
  tagline: "Nettoyage, entretien et peinture",
  phone: "05 02 91 21 16",
  whatsapp: "+2250502912116",
  email: "",
  address: "Abidjan, Côte d'Ivoire",
  serviceArea: "Abidjan et ses communes",
  openingHours: "",
};

export function getWhatsAppUrl(message?: string) {
  const number = businessInfo.whatsapp.replace(/[^\d]/g, "");
  const text =
    message ?? "Bonjour MG SERVICES, je souhaite demander un devis.";
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const services: ServiceItem[] = [
  {
    id: "mobilier",
    title: "Nettoyage de mobilier",
    summary:
      "Nettoyage en profondeur des tissus d'ameublement à domicile par aspiration et injection-extraction.",
    items: [
      "Canapés en tissu et fauteuils",
      "Matelas et sommiers tapissiers",
      "Détachage adapté au revêtement",
    ],
    image: "/images/service-mobilier.jpg",
    imageAlt: "Nettoyage d'un canapé en tissu par injection-extraction",
    icon: "sofa",
  },
  {
    id: "locaux",
    title: "Maisons et bureaux",
    summary:
      "Entretien courant ou ponctuel des logements et des locaux professionnels, incluant la remise en état après travaux.",
    items: [
      "Maisons, appartements et résidences",
      "Bureaux et espaces de travail",
      "Nettoyage complet de fin de chantier",
    ],
    image: "/images/service-locaux.jpg",
    imageAlt: "Bureaux et espace d'accueil nettoyés à Abidjan",
    icon: "home",
  },
  {
    id: "parcelles",
    title: "Entretien de parcelles",
    summary:
      "Débroussaillage, désherbage et nettoyage de terrains nus ou bâtis ainsi que de leurs abords.",
    items: [
      "Débroussaillage et fauchage de la végétation",
      "Désherbage des allées et bordures",
      "Désencombrement et évacuation des déchets verts",
    ],
    image: "/images/service-parcelles.jpg",
    imageAlt: "Débroussaillage et entretien d'une parcelle à Abidjan",
    icon: "leaf",
  },
  {
    id: "peinture",
    title: "Peinture et finitions",
    summary:
      "Travaux de peinture intérieure et extérieure pour la rénovation ou le rafraîchissement de bâtiments.",
    items: [
      "Préparation des supports, murs et plafonds",
      "Application de peinture intérieure et extérieure",
      "Reprises et finitions de surface",
    ],
    image: "/images/service-peinture.jpg",
    imageAlt: "Application de peinture murale intérieure au rouleau",
    icon: "paint",
  },
];

export const processSteps = [
  {
    step: "1",
    title: "Prise de contact",
    text: "Contactez-nous par téléphone au 05 02 91 21 16 ou sur WhatsApp en indiquant la prestation souhaitée et le lieu.",
  },
  {
    step: "2",
    title: "Évaluation et devis",
    text: "Nous précisons ensemble la surface et les travaux à prévoir, puis nous vous transmettons un devis détaillé.",
  },
  {
    step: "3",
    title: "Intervention sur site",
    text: "Les travaux sont réalisés à la date convenue, suivis d'une vérification sur place en fin de prestation.",
  },
];

// Ajoutez vos photos avant/après ici pour activer la section Réalisations.
export const galleryItems: GalleryItem[] = [];
