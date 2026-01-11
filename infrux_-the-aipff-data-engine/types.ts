
export enum PillarCategory {
  CONTRACTUAL = 'Contractual & Legal',
  TECHNICAL = 'Technical & Operational',
  FINANCIAL = 'Financial Model',
  MARKET = 'Market & Offtake',
  COUNTERPARTY = 'Counterparty Risk',
  REGULATORY = 'Regulatory & ESG',
  SPONSOR = 'Sponsor & Management',
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR',
}

export type UserTier = 'DEVELOPER_FREE' | 'DEVELOPER_ADVISORY' | 'INVESTOR_PRO';

export interface PillarDataPoint {
  label: string;
  value: string | number;
  description?: string;
}

export interface Pillar {
  category: PillarCategory;
  summary: string;
  dataPoints: PillarDataPoint[];
}

export interface RedFlag {
  id: string;
  riskLevel: RiskLevel;
  description: string;
  mitigation: string;
  sourcePillar: PillarCategory;
  probability?: number; // e.g., 0.15 for 15%
  costImpact?: number; // e.g., 50000000 for $50M
  insurable?: boolean;
}

export interface DocumentGap {
    documentName: string;
    status: 'Found' | 'Missing' | 'Draft';
    sourceFile?: string;
}

export interface BankabilityScorecard {
    completenessScore: number; // Percentage
    keyMetrics: PillarDataPoint[];
    highRiskFlags: number;
    mediumRiskFlags: number;
    lowRiskFlags: number;
}

// --- QUANTITATIVE DATA SCHEMA (V1) ---

// Part 1: "Risk Delta" Pairs Schema
export interface DegradationData {
    modeledCurve: Array<{ year: number; rate: number }>; // % degradation per year
    warrantedCap: Array<{ year: number; rate: number }>; // % max warranted degradation
}

export interface YieldData {
    p50_yield: number; // MWh/yr or kg/yr
    p90_yield: number; // MWh/yr or kg/yr
    p99_yield: number; // MWh/yr or kg/yr
    guaranteedAvailability: number; // Percentage (e.g., 0.95 for 95%)
}

export interface EfficiencyData {
    nameplateEfficiency: number; // e.g., kWh/kg or % RTE
    guaranteedEfficiency: number; // The contractually guaranteed minimum
    performanceLdCap: number; // Percentage of EPC contract value (e.g., 0.15 for 15%)
}

// Energy Extension Schema
export interface QuantitativeTechnicalData {
    technologyType: string;
    degradation: DegradationData;
    yield: YieldData;
    efficiency: EfficiencyData;
    assetUsefulLife: number; // years
    technologyReadinessLevel: number; // 1-9
}

export interface QuantitativeFinancialData {
    baseCaseProjectIRR: number; // Percentage (e.g., 14.5)
    p50_DSCR: number;
    dscrCovenant: number; // The minimum DSCR allowed in loan agreements
    lcoe_or_lcoh: number; // Levelized Cost ($/unit)
    merchantExposure: number; // Percentage of revenue
}

export interface QuantitativeContractualData {
    epcContractType: string;
    offtakeContractType: string;
    offtakeTenor: number; // years
    insurancePolicyExclusions: string[];
}

export interface QuantitativeCoreData {
    totalCapex: number;
    governingLaw: string;
}

// Updated Project Interface with Quantitative Schema
export interface Project {
  id: string;
  name: string;
  description: string;
  
  // New structured data for quantitative analysis
  quantitativeCore: QuantitativeCoreData;
  quantitativeTechnical: QuantitativeTechnicalData;
  quantitativeFinancial: QuantitativeFinancialData;
  quantitativeContractual: QuantitativeContractualData;
  
  // Existing structures for UI compatibility
  pillars: Pillar[];
  redFlags: RedFlag[];
  bankabilityScorecard: BankabilityScorecard;
  documentGapAnalysis: DocumentGap[];
}

export interface UploadedFile {
  id: string;
  name: string;
  status: 'processing' | 'complete' | 'error';
}

export interface ChatMessage {
    id:string;
    sender: 'user' | 'ai';
    text: string;
    sources?: string[];
}
