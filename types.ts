
export interface SolutionDetail {
  feature: string;
  description: string;
}

export interface Benefit {
  title: string;
  value: string;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  icon: string;
  detailedFeatures: string[];
  topFeatures: SolutionDetail[];
  enterpriseBenefits: Benefit[];
  longDescription: string;
  heroImage: string;
}

export interface PricingPlan {
  name: string;
  description: string;
  orderLimit: string;
  features: string[];
  cta: string;
  isPopular?: boolean;
}

export interface Integration {
  name: string;
  logo: string;
  category: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}
