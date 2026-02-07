
import React from 'react';
import { 
  Building2, 
  Cpu, 
  Lightbulb, 
  ShieldCheck, 
  Globe, 
  PhoneCall, 
  HardHat, 
  Rocket,
  Users,
  Briefcase
} from 'lucide-react';
import { Service, Stat, NavItem, Career, Project } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', view: 'home' },
  { label: 'À Propos', view: 'about' },
  { label: 'Services', view: 'services' },
  { label: 'Projets', view: 'projects' },
  { label: 'Hackaton', view: 'hackaton' },
  { label: 'Carrières', view: 'careers' },
  { label: 'Vie d\'Entreprise', view: 'life' },
  { label: 'Contact', view: 'contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'it-consulting',
    title: 'Conseil et autres activités informatiques',
    description: 'Accompagnement stratégique en transformation digitale, développement d\'applications sur mesure, intégration de systèmes et optimisation de vos processus IT.',
    icon: 'Cpu',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80',
  },
  {
    id: 'training-center',
    title: 'Centre de formation professionnelle, technique et qualifiante',
    description: 'Programmes de formation certifiants pour développer les compétences de vos équipes dans les domaines de l\'ingénierie, du digital et des métiers techniques.',
    icon: 'Users',
    imageUrl: 'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&q=80',
  },
  {
    id: 'telecom-services',
    title: 'Services de télécommunication',
    description: 'Déploiement de réseaux, solutions de connectivité, infrastructure télécoms et services de communication pour entreprises et administrations.',
    icon: 'PhoneCall',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80',
  },
  {
    id: 'fiscal-accounting',
    title: 'Conseil fiscal, comptable et accompagnement administratif',
    description: 'Expertise comptable, conseil fiscal, gestion administrative et accompagnement dans vos démarches réglementaires au Congo.',
    icon: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80',
  },
  {
    id: 'staffing',
    title: 'Mise à disposition du personnel',
    description: 'Solutions de recrutement et mise à disposition de personnel qualifié pour vos projets temporaires ou permanents en ingénierie et IT.',
    icon: 'Users',
    imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80',
  },
  {
    id: 'sanitation',
    title: 'Services d\'assainissement et hygiène publique',
    description: 'Gestion des déchets, assainissement urbain, solutions d\'hygiène publique et services environnementaux pour les collectivités et entreprises.',
    icon: 'ShieldCheck',
    imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80',
  },
  {
    id: 'engineering-offshore',
    title: 'Ingénierie et prestations des services Onshore et Offshore',
    description: 'Expertise en ingénierie pour projets terrestres et maritimes, prestations techniques complètes adaptées aux secteurs pétrolier, minier et industriel.',
    icon: 'HardHat',
    imageUrl: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80',
  },
];

export const PROJECTS: Project[] = [
  { 
    id: "pont-15-aout",
    title: "Pont du 15 Août", 
    category: "BTP", 
    location: "Brazzaville", 
    year: "2023", 
    image: "https://images.unsplash.com/photo-1545143333-11bb2f7d9366?auto=format&fit=crop&q=80&w=800",
    description: "Réalisation d'une étude structurelle approfondie et supervision des travaux de renforcement pour le Pont du 15 Août, monument emblématique de Brazzaville.",
    client: "Ministère des Grands Travaux",
    highlights: ["Expertise structurelle", "Innovation matériaux", "Respect des délais"]
  },
  { 
    id: "datacenter-pn",
    title: "Data Center Pointe-Noire", 
    category: "IT", 
    location: "Pointe-Noire", 
    year: "2024", 
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc4b?auto=format&fit=crop&q=80&w=800",
    description: "Conception et déploiement d'un Data Center de Tier III pour sécuriser les données critiques des entreprises pétrolières de la région côtière.",
    client: "Privé (Secteur Énergie)",
    highlights: ["Haute disponibilité", "Cybersécurité avancée", "Efficacité énergétique"]
  },
  { 
    id: "complexe-oyo",
    title: "Complexe Industriel Oyo", 
    category: "BTP", 
    location: "Oyo", 
    year: "2022", 
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800",
    description: "Maîtrise d'œuvre pour un complexe de transformation agro-industriel de 5000m², incluant zones de stockage réfrigérées.",
    client: "Société Nationale de Développement",
    highlights: ["Éco-conception", "Logistique intégrée", "Standards ISO"]
  },
  { 
    id: "reseau-gouv",
    title: "Réseau Inter-Ministériel", 
    category: "IT", 
    location: "Brazzaville", 
    year: "2021", 
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
    description: "Interconnexion sécurisée de 12 ministères via fibre optique et mise en place d'une plateforme de collaboration cloud souveraine.",
    client: "Gouvernement du Congo",
    highlights: ["Souveraineté numérique", "Fibre optique", "Cloud privé"]
  }
];

export const STATS: Stat[] = [
  { label: 'Projets Réalisés', value: '150+' },
  { label: 'Collaborateurs', value: '45' },
  { label: 'Années d\'Expérience', value: '12' },
  { label: 'Clients Satisfaits', value: '98%' },
];

export const CAREERS: Career[] = [
  { id: '1', title: 'Ingénieur Structure Senior', department: 'Génie Civil', location: 'Brazzaville', type: 'CDI' },
  { id: '2', title: 'Expert Cybersécurité', department: 'IT', location: 'Pointe-Noire', type: 'CDI' },
  { id: '3', title: 'Chef de Projet Logistique', department: 'Supply Chain', location: 'Brazzaville', type: 'CDD' },
];

export const COMPANY_INFO = {
  name: 'ING-GROUP',
  slogan: 'L\'ingénierie au service du développement durable au Congo.',
  addressBrazzaville: '17 Rue de la Mission, Centre-ville, Brazzaville',
  addressPointeNoire: 'MVOUMOU PHARMACIE LATIN, Arrêt de bus, ÉTAGE, Pointe-Noire',
  phone: '+242 06 687 54 22',
  email: 'contact@ing-groupe.cg',
  rccm: '25-A-11-00051',
  scien: '2095794',
  sciet: '2095794010',
  niu: 'P230000003164346',
};

export const PARTNERS = [
  {
    id: 'ministere-btp',
    name: 'MINISTÈRE BTP',
    tag: 'Partenaire État',
    logo: 'MinisterBtp.jfif',
  },
  {
    id: 'snpc-group',
    name: 'SNPC GROUP',
    tag: 'Énergie & IT',
    logo: 'SNPCjfif.jfif',
  },
  {
    id: 'congo-terminal',
    name: 'CONGO TERMINAL',
    tag: 'Logistique',
    logo: 'Congoterminal.jfif',
  },
  {
    id: 'arpce-congo',
    name: 'ARPCE CONGO',
    tag: 'Telecoms',
    logo: 'acpe.png',
  },
  {
    id: 'banque-postale',
    name: 'BANQUE POSTALE',
    tag: 'Finance',
    logo: 'logoposte.png',
  },
] as const;

export const getIcon = (iconName: string, className?: string) => {
  const props = { className, strokeWidth: 1.5 };
  switch (iconName) {
    case 'HardHat': return <HardHat {...props} />;
    case 'Cpu': return <Cpu {...props} />;
    case 'Lightbulb': return <Lightbulb {...props} />;
    case 'Globe': return <Globe {...props} />;
    case 'ShieldCheck': return <ShieldCheck {...props} />;
    case 'PhoneCall': return <PhoneCall {...props} />;
    case 'Building2': return <Building2 {...props} />;
    case 'Rocket': return <Rocket {...props} />;
    case 'Users': return <Users {...props} />;
    case 'Briefcase': return <Briefcase {...props} />;
    default: return <Building2 {...props} />;
  }
};
