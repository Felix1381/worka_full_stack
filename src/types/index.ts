import { Types } from 'mongoose';

// Types de base
export type UserRole = 'client' | 'freelancer';
export type ProjectStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type ProposalStatus = 'pending' | 'accepted' | 'rejected';

// Interface User
export interface IUser {
  _id: Types.ObjectId | string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  location: string;
  
  // Spécifique Freelancer
  bio?: string;
  skills?: string[];
  hourlyRate?: number;
  experience?: string;
  portfolio?: {
    title: string;
    url: string;
    description?: string;
  }[];
  
  // Spécifique Client
  company?: string;
  companyDescription?: string;
  
  createdAt: Date;
  updatedAt: Date;
}

// Interface Project
export interface IProject {
  _id: Types.ObjectId | string;
  title: string;
  description: string;
  category: string;
  skills: string[];
  budget: {
    min: number;
    max: number;
  };
  deadline: Date;
  status: ProjectStatus;
  client: Types.ObjectId | string | IUser;
  selectedFreelancer?: Types.ObjectId | string | IUser;
  proposalsCount?: number;
  createdAt: Date;
  updatedAt: Date;
}

// Interface Proposal
export interface IProposal {
  _id: Types.ObjectId | string;
  project: Types.ObjectId | string | IProject;
  freelancer: Types.ObjectId | string | IUser;
  coverLetter: string;
  proposedPrice: number;
  deliveryTime: number; // en jours
  status: ProposalStatus;
  createdAt: Date;
  updatedAt: Date;
}

// Interface Review (pour phase 2)
export interface IReview {
  _id: Types.ObjectId | string;
  project: Types.ObjectId | string | IProject;
  reviewer: Types.ObjectId | string | IUser;
  reviewee: Types.ObjectId | string | IUser;
  rating: number; // 1-5
  comment: string;
  createdAt: Date;
}

// Catégories de projets pour le marché togolais
export const PROJECT_CATEGORIES = [
  'Développement Web',
  'Développement Mobile',
  'Design Graphique',
  'UI/UX Design',
  'Rédaction & Traduction',
  'Marketing Digital',
  'SEO & Référencement',
  'Gestion de Réseaux Sociaux',
  'Photographie & Vidéo',
  'Animation & Montage',
  'Assistance Virtuelle',
  'Saisie de Données',
  'Consulting Business',
  'Formation & Éducation',
  'Autre',
] as const;

export type ProjectCategory = typeof PROJECT_CATEGORIES[number];

// Compétences populaires
export const POPULAR_SKILLS = [
  // Développement
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'PHP',
  'WordPress',
  'Laravel',
  
  // Design
  'Figma',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'UI Design',
  'UX Design',
  
  // Marketing
  'SEO',
  'Google Ads',
  'Facebook Ads',
  'Content Marketing',
  'Email Marketing',
  
  // Autre
  'Rédaction',
  'Traduction FR/EN',
  'Excel',
  'Gestion de Projet',
] as const;

// Villes togolaises principales
export const TOGO_CITIES = [
  'Lomé',
  'Sokodé',
  'Kara',
  'Kpalimé',
  'Atakpamé',
  'Dapaong',
  'Tsévié',
  'Aného',
  'Bassar',
  'Tchamba',
  'Autre',
] as const;

export type TogoCity = typeof TOGO_CITIES[number];
