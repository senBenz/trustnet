// =============================================================================
// TrustNet Digital - Site Configuration
// Premium Digital Subscriptions in Morocco
// Edit ONLY this file to customize all content across the site.
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
  whatsappNumber: string;
  whatsappMessage: string;
}

export const siteConfig: SiteConfig = {
  title: "TrustNet Digital | Abonnements digitaux premium au Maroc",
  description:
    "Accédez à des services digitaux premium en toute confiance : Netflix, ChatGPT Pro, Canva Pro, Gemini Pro et plus. Livraison rapide, service fiable et prix abordables au Maroc.",
  language: "fr",
  // Use digits only for WhatsApp deep link (wa.me)
  whatsappNumber: "212785719154",
  whatsappMessage:
    "Bonjour TrustNet Digital ! Je suis intéressé par vos abonnements digitaux premium. Pouvez-vous m’aider ?",
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music" | "zap" | "shield" | "help-circle" | "message-circle";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  backgroundImage: "/hero-bg.jpg",
  brandName: "TrustNet Digital",
  decodeText: "ACCÈS DIGITAL PREMIUM",
  decodeChars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*",
  subtitle:
    "Abonnements premium de confiance livrés rapidement. Netflix, ChatGPT Pro, Canva Pro, Gemini Pro et plus — au même endroit.",
  ctaPrimary: "Commander sur WhatsApp",
  ctaPrimaryTarget: "contact",
  ctaSecondary: "Voir les offres",
  ctaSecondaryTarget: "products",
  cornerLabel: "DE CONFIANCE AU MAROC",
  cornerDetail: "500+ clients satisfaits",
  navItems: [
    { label: "Offres", sectionId: "products", icon: "disc" },
    { label: "Pourquoi nous", sectionId: "features", icon: "shield" },
    { label: "FAQ", sectionId: "faq", icon: "help-circle" },
    { label: "Contact", sectionId: "contact", icon: "message-circle" },
  ],
};

// -- Products Section (Album Cube repurposed) ---------------------------------
export interface Product {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  originalPrice: string;
  image: string;
  features: string[];
}

export interface ProductsConfig {
  products: Product[];
  sectionLabel: string;
  sectionTitle: string;
  scrollHint: string;
}

export const productsConfig: ProductsConfig = {
  sectionLabel: "OFFRES PREMIUM",
  sectionTitle: "Choisissez votre service",
  scrollHint: "Faites défiler pour découvrir toutes les offres",
  products: [
    {
      id: 1,
      title: "Netflix Premium",
      subtitle: "STREAMING",
      description:
        "Streaming Ultra HD sur 4 écrans. Regardez vos films et séries préférés sans limites.",
      price: "40 MAD",
      originalPrice: "65 MAD",
      image: "/netflix-premium.jpg",
      features: ["4K Ultra HD", "4 écrans", "Sans publicité", "Livraison instantanée"],
    },
    {
      id: 2,
      title: "ChatGPT Pro",
      subtitle: "PUISSANCE IA",
      description:
        "Accès illimité à GPT-4 avec des réponses plus rapides et une priorité aux heures de pointe.",
      price: "35 MAD",
      originalPrice: "299 MAD",
      image: "/chatgpt-pro.jpg",
      features: ["Accès GPT-4", "Vitesse prioritaire", "Sans limites", "Disponible 24h/24"],
    },
    {
      id: 3,
      title: "Canva Pro",
      subtitle: "DESIGN",
      description:
        "Outils de design professionnels avec modèles premium, banques d’images et kit de marque.",
      price: "20 MAD",
      originalPrice: "129 MAD",
      image: "/canva-pro.jpg",
      features: ["100M+ photos libres", "Kit de marque", "Redimensionnement magique", "Collaboration d’équipe"],
    },
    {
      id: 4,
      title: "Gemini Pro",
      subtitle: "GOOGLE AI",
      description: "L’IA la plus avancée de Google avec raisonnement poussé et aide au code.",
      price: "25 MAD",
      originalPrice: "229 MAD",
      image: "/gemini-pro.jpg",
      features: ["IA avancée", "Assistant de code", "Contexte 2M tokens", "Intégration Google"],
    },
  ],
};

// -- Features Section (Parallax Gallery repurposed) ---------------------------
export interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface FeaturesConfig {
  sectionLabel: string;
  sectionTitle: string;
  featuresLabel: string;
  featuresTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  features: Feature[];
  galleryImages: { id: number; src: string; title: string; date: string }[];
}

export const featuresConfig: FeaturesConfig = {
  sectionLabel: "POURQUOI NOUS CHOISIR",
  sectionTitle: "La différence TrustNet",
  featuresLabel: "NOTRE PROMESSE",
  featuresTitle: "Fondé sur la confiance",
  marqueeTexts: [
    "SERVICE DE CONFIANCE",
    "LIVRAISON RAPIDE",
    "QUALITÉ PREMIUM",
    "SUPPORT 24/7",
    "PRIX ABORDABLES",
    "PAIEMENT SÉCURISÉ",
    "CLIENTS SATISFAITS",
    "LE CHOIX DU MAROC",
  ],
  endCtaText: "Prêt à commencer ?",
  features: [
    {
      id: 1,
      title: "Service de confiance",
      description:
        "Comptes vérifiés avec garantie 100 %. Votre satisfaction est notre priorité.",
      image: "/feature-trust.jpg",
    },
    {
      id: 2,
      title: "Ultra rapide",
      description: "Recevez votre compte premium en quelques minutes après la confirmation du paiement.",
      image: "/feature-speed.jpg",
    },
    {
      id: 3,
      title: "Support 24/7",
      description:
        "Notre équipe est toujours disponible pour répondre à vos questions et vous aider.",
      image: "/feature-support.jpg",
    },
    {
      id: 4,
      title: "Meilleurs prix",
      description: "Des services premium à des prix imbattables. Économisez jusqu’à 40 % sur vos abonnements.",
      image: "/feature-price.jpg",
    },
  ],
  galleryImages: [
    { id: 1, src: "/gallery-1.jpg", title: "Happy Customer", date: "2024" },
    { id: 2, src: "/gallery-2.jpg", title: "Secure Payment", date: "2024" },
    { id: 3, src: "/gallery-3.jpg", title: "Creative Pro", date: "2024" },
    { id: 4, src: "/gallery-4.jpg", title: "Family Time", date: "2024" },
  ],
};

// -- FAQ Section (Tour Schedule repurposed) -----------------------------------
export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface FAQConfig {
  sectionLabel: string;
  sectionTitle: string;
  visualImage: string;
  contactButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  categoryLabels: {
    ordering: string;
    delivery: string;
    support: string;
    payment: string;
  };
  faqItems: FAQItem[];
}

export const faqConfig: FAQConfig = {
  sectionLabel: "DES QUESTIONS ?",
  sectionTitle: "Questions fréquentes",
  visualImage: "/faq-visual.jpg",
  contactButtonText: "Demander sur WhatsApp",
  detailsButtonText: "Voir la réponse",
  bottomNote: "Vous avez encore des questions ?",
  bottomCtaText: "Écrivez-nous",
  categoryLabels: {
    ordering: "Commande",
    delivery: "Livraison",
    support: "Support",
    payment: "Paiement",
  },
  faqItems: [
    {
      id: 1,
      question: "Comment passer une commande ?",
      answer:
        "Cliquez simplement sur le bouton « Commander sur WhatsApp », indiquez-nous le service que vous souhaitez et nous vous guiderons dans un processus rapide de 2 minutes.",
      category: "ordering",
    },
    {
      id: 2,
      question: "En combien de temps vais-je recevoir mon compte ?",
      answer:
        "La plupart des comptes sont livrés en 5 à 15 minutes après la confirmation du paiement. En période de forte demande, cela peut aller jusqu’à 1 heure.",
      category: "delivery",
    },
    {
      id: 3,
      question: "Le paiement est-il sécurisé ?",
      answer:
        "Oui ! Nous utilisons des moyens de paiement locaux fiables au Maroc. Vos informations de paiement ne sont jamais stockées sur nos serveurs.",
      category: "payment",
    },
    {
      id: 4,
      question: "Que se passe-t-il si j’ai besoin d’aide après l’achat ?",
      answer:
        "Notre équipe support est disponible 24h/24 sur WhatsApp. Un problème avec votre compte ? Nous le remplaçons gratuitement sous 7 jours.",
      category: "support",
    },
    {
      id: 5,
      question: "Quels services sont disponibles ?",
      answer:
        "Nous proposons Netflix Premium, ChatGPT Pro, Canva Pro, Gemini Pro, Spotify Premium, YouTube Premium et bien d’autres. Demandez-nous la liste complète !",
      category: "ordering",
    },
    {
      id: 6,
      question: "Puis-je partager mon compte avec ma famille ?",
      answer:
        "La plupart de nos comptes supportent plusieurs utilisateurs. Netflix Premium permet 4 écrans, idéal pour le partage en famille.",
      category: "support",
    },
  ],
};

// -- Footer / Contact Section -------------------------------------------------
export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music" | "facebook" | "message-circle";
  label: string;
  href: string;
}

export interface FooterConfig {
  contactImage: string;
  contactAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  brandLabel: string;
  brandName: string;
  brandSubtitle: string;
  companyName: string;
  companyDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  hoursLabel: string;
  hours: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: { id: number; src: string }[];
}

export const footerConfig: FooterConfig = {
  contactImage: "/contact-visual.jpg",
  contactAlt: "Support TrustNet Digital",
  heroTitle: "CONTACTEZ-NOUS",
  heroSubtitle: "Nous vous aidons à obtenir un accès premium",
  brandLabel: "VOTRE PARTENAIRE DE CONFIANCE",
  brandName: "TrustNet Digital",
  brandSubtitle: "Services digitaux premium au Maroc",
  companyName: "TrustNet Digital",
  companyDescription:
    "Votre source de confiance pour des abonnements digitaux premium au Maroc. Accès rapide, sécurisé et abordable aux meilleurs services du monde.",
  quickLinksTitle: "Liens rapides",
  quickLinks: ["Accueil", "Offres", "Pourquoi nous", "FAQ", "Contact"],
  contactTitle: "Informations de contact",
  emailLabel: "E-mail",
  email: "hello@trustnetdigital.ma",
  phoneLabel: "WhatsApp",
  phone: "+212 785-719154",
  hoursLabel: "Horaires",
  hours: "Support 24h/24",
  ctaTitle: "Prêt à commencer ?",
  ctaDescription: "Obtenez votre compte premium en quelques minutes. Envoyez-nous un message sur WhatsApp dès maintenant !",
  ctaButtonText: "Commander sur WhatsApp",
  subscribeAlertMessage:
    "Merci pour votre intérêt ! Veuillez nous écrire sur WhatsApp pour finaliser votre commande.",
  copyrightText: "© 2024 TrustNet Digital. Tous droits réservés.",
  bottomLinks: ["Politique de confidentialité", "Conditions d’utilisation", "Politique de remboursement"],
  socialLinks: [
    {
      icon: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/tru_stnet?igsh=ZGh3aHB6YjBpd3Ri",
    },
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "twitter", label: "Twitter", href: "#" },
    { icon: "message-circle", label: "WhatsApp", href: "#" },
  ],
  galleryImages: [
    { id: 1, src: "/netflix-premium.jpg" },
    { id: 2, src: "/chatgpt-pro.jpg" },
    { id: 3, src: "/canva-pro.jpg" },
    { id: 4, src: "/gemini-pro.jpg" },
  ],
};

// -- Testimonials Section (Additional) ----------------------------------------
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface TestimonialsConfig {
  sectionLabel: string;
  sectionTitle: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  sectionLabel: "TESTIMONIALS",
  sectionTitle: "What Our Customers Say",
  testimonials: [
    {
      id: 1,
      name: "Ahmed K.",
      role: "Casablanca",
      content: "Got my Netflix account in under 10 minutes. Super fast and reliable service!",
      rating: 5,
    },
    {
      id: 2,
      name: "Sarah M.",
      role: "Rabat",
      content: "Best prices I've found in Morocco. ChatGPT Pro works perfectly. Highly recommend!",
      rating: 5,
    },
    {
      id: 3,
      name: "Youssef B.",
      role: "Marrakech",
      content: "Great customer support. Had a small issue and they fixed it immediately. 5 stars!",
      rating: 5,
    },
  ],
};
