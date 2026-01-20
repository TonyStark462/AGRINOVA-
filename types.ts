
export type Language = 'en' | 'hi' | 'mr' | 'ta' | 'pa' | 'as' | 'bn';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  image?: string;
}

export interface Notification {
  id: string;
  type: 'warning' | 'info' | 'critical';
  title: string;
  message: string;
  timestamp: Date;
}

export interface EnvironmentData {
  soilPH: number;
  soilMoisture: number;
  regionalAvgMoisture: number;
  temperature: number;
  humidity: number;
  windSpeed: number;
  startTime: string;
}

export interface FireRiskData {
  currentTemp: number;
  currentWindSpeed: number;
  thresholdTemp: number;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface DiseaseAnalysis {
  detected: boolean;
  type: 'pest' | 'disease' | 'nutrition';
  diseaseName: string;
  confidence: number;
  symptoms: string[];
  treatment: string;
  urgency: 'Low' | 'Medium' | 'High';
}

export interface SustainabilityReport {
  forecast: string;
  waterSavingsPotential: string;
  healthIndex: number;
  soilHealthExplanation: string;
}

export interface AgriNovaNewsArticle {
  title: string;
  summary: string;
  sourceUrl: string;
  imageUrl: string;
  category: 'Tech' | 'Law' | 'General';
  date?: string;
}

export type AgriNewsArticle = AgriNovaNewsArticle;
