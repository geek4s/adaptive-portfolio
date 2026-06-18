export interface ProjectData {
  description: string;
  tag: string;
  metric1: string;
  metric2: string;
}

export interface TechStackExplanation {
  core: string;
  engine: string;
  logic: string;
  mesh: string;
}

export interface PortfolioData {
  headerTitle: string;
  narrationLabel: string;
  narrationFeed: string;
  neuralLedger: ProjectData;
  citadelOS: ProjectData;
  mintCommerce: ProjectData;
  techStackExplanation: TechStackExplanation;
}

export type ViewType = "recruiter" | "architect" | "visitor" | "custom";

export interface BookItem {
  title: string;
  author: string;
  quote: string;
}

export interface PhilosophyItem {
  id: string;
  title: string;
  description: string;
}

export interface SeedItem {
  id: string;
  title: string;
  category: string;
  description: string;
  svgType: "brutalist" | "synth" | "fungal";
}
