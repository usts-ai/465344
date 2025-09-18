// Données mockées pour l'application KIDMOVE

// Données des bus en cours de trajet
export const activeBuses = [
  { 
    id: 'BUS001', 
    nom: 'Bus École Primaire Les Lilas', 
    chauffeur: 'Thomas K.', 
    position: 'En route - 3 min', 
    etatTrajet: 'À l\'heure',
    location: { lat: 30, lng: 40 }
  },
  { 
    id: 'BUS002', 
    nom: 'Bus Collège Saint-Michel', 
    chauffeur: 'Marie L.', 
    position: 'Arrêt - Marché Central', 
    etatTrajet: 'À l\'heure',
    location: { lat: 60, lng: 70 }
  },
  { 
    id: 'BUS003', 
    nom: 'Bus École Élémentaire Sunshine', 
    chauffeur: 'Jean B.', 
    position: 'En route - 10 min', 
    etatTrajet: 'Retard 5 min',
    location: { lat: 45, lng: 20 }
  }
];

// Données des témoignages
export const testimonials = [
  {
    id: 1,
    name: 'Sophie Dupont',
    role: 'Parent d\'élève',
    content: 'KIDMOVE a complètement transformé notre routine matinale. Je peux suivre le bus de ma fille en temps réel et je reçois des notifications lorsqu\'elle arrive à l\'école. Je me sens beaucoup plus sereine !',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5
  },
  {
    id: 2,
    name: 'Marc Lefèvre',
    role: 'Parent de deux enfants',
    content: 'Le covoiturage entre parents est une fonctionnalité géniale. J\'ai rencontré d\'autres familles du quartier et nous nous organisons maintenant pour les trajets scolaires. Économique et écologique !',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 5
  },
  {
    id: 3,
    name: 'Amina Ndiaye',
    role: 'Maman de 3 enfants',
    content: 'Avec mes trois enfants dans différentes écoles, la logistique était un cauchemar avant KIDMOVE. Maintenant, je peux réserver leurs trajets en quelques clics et suivre chacun d\'eux. Un gain de temps incroyable !',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    rating: 4
  }
];

// Données des fonctionnalités
export const features = [
  {
    icon: 'shield-check',
    title: "Transport scolaire sécurisé",
    description: "Abonnements et réservations ponctuelles pour le transport de vos enfants avec des chauffeurs vérifiés."
  },
  {
    icon: 'users',
    title: "Covoiturage entre parents",
    description: "Organisez ou rejoignez des covoiturages avec d'autres parents pour optimiser les trajets scolaires."
  },
  {
    icon: 'location-marker',
    title: "Suivi en temps réel",
    description: "Recevez des notifications et suivez le trajet de vos enfants en temps réel sur une carte interactive."
  }
];

// Statistiques de l'application
export const stats = [
  {
    value: '5000+',
    label: 'Utilisateurs actifs'
  },
  {
    value: '20+',
    label: 'Villes desservies'
  },
  {
    value: '98%',
    label: 'Parents satisfaits'
  },
  {
    value: '100%',
    label: 'Trajets sécurisés'
  }
];

// Mesures de sécurité
export const securityMeasures = [
  {
    icon: 'information-circle',
    title: "Vérification des chauffeurs",
    description: "Tous nos chauffeurs subissent une vérification rigoureuse des antécédents et sont formés spécialement."
  },
  {
    icon: 'shield',
    title: "Véhicules équipés et sécurisés",
    description: "Tous les véhicules sont équipés de systèmes de géolocalisation et sont régulièrement inspectés."
  },
  {
    icon: 'bell',
    title: "Alertes et notifications",
    description: "Recevez des notifications lors du départ, de l'arrivée et en cas d'imprévu pendant le trajet."
  }
];

// Liens du footer
export const footerLinks = {
  application: [
    { label: 'Télécharger', url: '#' },
    { label: 'Fonctionnalités', url: '#' },
    { label: 'Tarification', url: '#' },
    { label: 'FAQ', url: '#' },
  ],
  entreprise: [
    { label: 'À propos', url: '#' },
    { label: 'Équipe', url: '#' },
    { label: 'Emplois', url: '#' },
    { label: 'Contact', url: '#' },
  ],
  resources: [
    { label: 'Blog', url: '#' },
    { label: 'Tutoriels', url: '#' },
    { label: 'Support', url: '#' },
    { label: 'Partenaires', url: '#' },
  ],
  legal: [
    { label: 'Conditions d\'utilisation', url: '#' },
    { label: 'Politique de confidentialité', url: '#' },
    { label: 'Mentions légales', url: '#' },
    { label: 'Cookies', url: '#' },
  ]
};
