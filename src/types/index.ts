export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  tagline: string;
  website: string;
  founded: number;
  yearsInMarket: number;
  rating: number;
  reviewCount: number;
  pricePerSqft: { min: number; max: number };
  cities: string[];
  cityCount: number;
  showroomCount: number;
  warrantyYears: number;
  deliveryDays: number;
  projectsCompleted: number;
  designersCount: number;
  hardwareBrands: string[];
  materials: {
    plywoodType: string;
    mdfHdf: string;
    laminateQuality: string;
    edgeBanding: string;
    backPanel: string;
  };
  pricing: {
    estimated2BHK: { min: number; max: number };
    wardrobeCost: { min: number; max: number };
    kitchenCost: { min: number; max: number };
    hiddenCharges: boolean;
  };
  design: {
    freeConsultation: boolean;
    design3D: boolean;
    revisions: number;
  };
  delivery: {
    avgTimeline: number;
    installationDays: number;
    delayPenalty: boolean;
  };
  warranty: {
    productYears: number;
    serviceYears: number;
  };
  transparency: {
    materialSheet: boolean;
    boqAvailable: boolean;
    priceBreakdown: boolean;
  };
  marketPresence: "High" | "Medium" | "Growing";
  fundingRaised: string;
  marketShareEstimate: string;
  pros: string[];
  cons: string[];
  popularCities: string[];
  colors: { primary: string; accent: string };
  rank: number;
}

export interface DesignItem {
  id: string;
  title: string;
  category: "kitchen" | "wardrobe" | "bedroom" | "living" | "tvunit";
  image: string;
  estimatedCost: { min: number; max: number };
  materials: string[];
  brands: string[];
  style: string;
  sqft?: number;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  brand: string;
  publishDate: string;
  image: string;
  slug: string;
}

export interface LeadData {
  name: string;
  city: string;
  phone: string;
  budget: string;
  houseSize: string;
  homeType: string;
}

export interface CostEstimate {
  city: string;
  houseSize: number;
  homeType: string;
  budget: number;
  estimatedCost: { min: number; max: number };
  recommendedBrands: string[];
  breakdown: {
    kitchen: number;
    bedrooms: number;
    livingRoom: number;
    bathrooms: number;
    miscellaneous: number;
  };
}

export interface MaterialComparison {
  id: string;
  title: string;
  slug: string;
  material1: string;
  material2: string;
  description: string;
}

export interface CityPage {
  city: string;
  slug: string;
  brands: string[];
  avgCostPerSqft: { min: number; max: number };
  popularStyles: string[];
  totalShowrooms: number;
}
