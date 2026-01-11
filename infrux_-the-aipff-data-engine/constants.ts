
import { Project, PillarCategory, RiskLevel, QuantitativeTechnicalData, QuantitativeFinancialData, QuantitativeContractualData, QuantitativeCoreData, Pillar } from './types';

export const PILLAR_DEFINITIONS: Record<PillarCategory, { description: string }> = {
  [PillarCategory.CONTRACTUAL]: { description: "Analysis of legal agreements, permits, and contractual obligations." },
  [PillarCategory.TECHNICAL]: { description: "Assessment of technology viability, engineering design, and operational plan." },
  [PillarCategory.FINANCIAL]: { description: "Scrutiny of financial models, revenue projections, and cost assumptions." },
  [PillarCategory.MARKET]: { description: "Evaluation of market demand, offtake agreements, and competitive landscape." },
  [PillarCategory.COUNTERPARTY]: { description: "Review of the financial strength and reliability of key partners (EPC, offtaker)." },
  [PillarCategory.REGULATORY]: { description: "Verification of compliance with regulations, environmental standards, and ESG criteria." },
  [PillarCategory.SPONSOR]: { description: "Assessment of the project sponsor's track record, experience, and financial backing." },
};

// --- MOCK DATA FOR NEOM GREEN HYDROGEN PROJECT ---

const NEOM_CORE: QuantitativeCoreData = {
  totalCapex: 8400000000,
  governingLaw: 'English Law',
};

const NEOM_TECH: QuantitativeTechnicalData = {
  technologyType: 'Alkaline Electrolyzer',
  technologyReadinessLevel: 7,
  assetUsefulLife: 30,
  degradation: {
    modeledCurve: [{ year: 1, rate: 0.005 }, { year: 5, rate: 0.006 }, { year: 10, rate: 0.0075 }],
    warrantedCap: [{ year: 1, rate: 0.01 }, { year: 10, rate: 0.012 }]
  },
  yield: {
    p50_yield: 1200000, // kg/day
    p90_yield: 1050000,
    p99_yield: 950000,
    guaranteedAvailability: 0.95
  },
  efficiency: {
    nameplateEfficiency: 65, // kWh/kg H2
    guaranteedEfficiency: 62,
    performanceLdCap: 0.15
  }
};

const NEOM_FINANCIAL: QuantitativeFinancialData = {
  baseCaseProjectIRR: 14.5,
  p50_DSCR: 1.5,
  dscrCovenant: 1.2,
  lcoe_or_lcoh: 2.5, // $/kg
  merchantExposure: 0,
};

const NEOM_CONTRACTUAL: QuantitativeContractualData = {
  epcContractType: 'Turnkey',
  offtakeContractType: 'Take-or-Pay',
  offtakeTenor: 30,
  insurancePolicyExclusions: ['Cybersecurity Breach', 'War and Terrorism'],
};

// Derive Pillar data for UI from quantitative data
const neomPillars: Pillar[] = [
    {
      category: PillarCategory.TECHNICAL,
      summary: 'The project utilizes proven alkaline electrolyzer technology from a reputable supplier. Performance guarantees are in place, but scaling to this magnitude presents novel operational challenges.',
      dataPoints: [
        { label: 'Technology', value: NEOM_TECH.technologyType },
        { label: 'TRL', value: NEOM_TECH.technologyReadinessLevel },
        { label: 'Guaranteed Efficiency', value: `${NEOM_TECH.efficiency.guaranteedEfficiency} kWh/kg` },
      ],
    },
    {
      category: PillarCategory.FINANCIAL,
      summary: 'The financial model appears robust with a conservative LCOH. However, it is highly sensitive to renewable energy uptime and O&M costs.',
      dataPoints: [
        { label: 'Total CAPEX', value: `$${(NEOM_CORE.totalCapex / 1000000000).toFixed(1)} Billion` },
        { label: 'Projected IRR', value: `${NEOM_FINANCIAL.baseCaseProjectIRR}%` },
        { label: 'P50 DSCR', value: `${NEOM_FINANCIAL.p50_DSCR}x` },
      ],
    },
     {
      category: PillarCategory.MARKET,
      summary: `A ${NEOM_CONTRACTUAL.offtakeTenor}-year offtake agreement is secured with a major industrial gas company for the full production volume of green ammonia, mitigating market price risk.`,
      dataPoints: [
        { label: 'Offtake Type', value: NEOM_CONTRACTUAL.offtakeContractType },
        { label: 'Product', value: 'Green Ammonia' },
        { label: 'Merchant Exposure', value: `${NEOM_FINANCIAL.merchantExposure}%` },
      ],
    },
];

export const MOCK_PROJECT_NEOM_H2: Project = {
  id: 'proj_neom_h2_2026',
  name: 'NEOM Green Hydrogen Project',
  description: 'A world-scale green hydrogen production facility located in NEOM, Saudi Arabia, powered entirely by renewable energy.',
  quantitativeCore: NEOM_CORE,
  quantitativeTechnical: NEOM_TECH,
  quantitativeFinancial: NEOM_FINANCIAL,
  quantitativeContractual: NEOM_CONTRACTUAL,
  pillars: neomPillars,
  redFlags: [
    {
      id: 'rf1',
      riskLevel: RiskLevel.HIGH,
      description: 'CASCADING RISK: IF unprecedented scale leads to integration issues (Technical), THEN uptime could fall below the guaranteed 95% availability (Contractual), LEADING TO reduced revenue that breaches the 1.2x DSCR covenant (Financial).',
      mitigation: 'A phased commissioning plan and a robust predictive maintenance model using AI monitoring are proposed.',
      sourcePillar: PillarCategory.TECHNICAL,
      probability: 0.15,
      costImpact: 250000000,
      insurable: true,
    },
    {
      id: 'rf2',
      riskLevel: RiskLevel.MEDIUM,
      description: 'CASCADING RISK: IF O&M costs increase by 10% (Financial), AND the off-taker is unable to pass through costs due to a fixed-price contract (Contractual), THEN Project IRR will drop by 150bps, impacting equity returns.',
      mitigation: 'Long-term service agreements with key equipment suppliers help cap expenditure volatility.',
      sourcePillar: PillarCategory.FINANCIAL,
      probability: 0.20,
      costImpact: 80000000,
    },
  ],
  bankabilityScorecard: {
    completenessScore: 85,
    keyMetrics: [
        { label: 'Total CAPEX', value: '$8.4 Billion' },
        { label: 'Projected IRR', value: '14.5%' },
        { label: 'Offtaker Rating', value: 'A+' },
    ],
    highRiskFlags: 1,
    mediumRiskFlags: 1,
    lowRiskFlags: 1,
  },
  documentGapAnalysis: [
      { documentName: 'EPC Contract', status: 'Found', sourceFile: 'Final_EPC_Agreement_v3.1.pdf' },
      { documentName: 'Offtake Agreement', status: 'Found', sourceFile: 'Ammonia_Offtake_Term_Sheet.docx'},
      { documentName: 'Grid Interconnection Agreement', status: 'Missing' },
      { documentName: 'Insurance Term Sheet', status: 'Draft', sourceFile: 'Insurance_TS_draft_v1.pdf' },
  ]
};


// --- MOCK DATA FOR CLAES PROJECT ---

const CLAES_CORE: QuantitativeCoreData = {
    totalCapex: 150000000,
    governingLaw: 'UK Law',
};

const CLAES_TECH: QuantitativeTechnicalData = {
    technologyType: 'Compressed Liquid Air Energy Storage',
    technologyReadinessLevel: 6,
    assetUsefulLife: 25,
    degradation: {
        modeledCurve: [{ year: 1, rate: 0.01 }, { year: 5, rate: 0.015 }],
        warrantedCap: [{ year: 1, rate: 0.02 }, { year: 5, rate: 0.025 }]
    },
    yield: {
        p50_yield: 100000, // MWh/yr
        p90_yield: 85000,
        p99_yield: 75000,
        guaranteedAvailability: 0.97
    },
    efficiency: {
        nameplateEfficiency: 0.65, // 65% RTE
        guaranteedEfficiency: 0.60,
        performanceLdCap: 0.20
    }
};

const CLAES_FINANCIAL: QuantitativeFinancialData = {
    baseCaseProjectIRR: 16.2,
    p50_DSCR: 1.4,
    dscrCovenant: 1.15,
    lcoe_or_lcoh: 150, // $/MWh
    merchantExposure: 40,
};

const CLAES_CONTRACTUAL: QuantitativeContractualData = {
    epcContractType: 'Split-Scope',
    offtakeContractType: 'Capacity Market + Merchant',
    offtakeTenor: 15,
    insurancePolicyExclusions: ['Inherent Design Defects', 'Loss of Market'],
};

const claesPillars: Pillar[] = [
    {
      category: PillarCategory.TECHNICAL,
      summary: 'The core CLAES technology is proven at a pilot scale (5 MW), but this is the first full-scale commercial deployment. Efficiency degradation curves are based on projections, not long-term operational data.',
      dataPoints: [
        { label: 'Technology', value: CLAES_TECH.technologyType },
        { label: 'TRL', value: CLAES_TECH.technologyReadinessLevel },
        { label: 'Guaranteed RTE', value: `${CLAES_TECH.efficiency.guaranteedEfficiency * 100}%` },
      ],
    },
    {
        category: PillarCategory.MARKET,
        summary: 'The project will participate in the UK capacity market and ancillary services. Revenue stack is complex and subject to merchant risk, though capacity payments provide a floor.',
        dataPoints: [
          { label: 'Primary Market', value: 'UK Capacity Market' },
          { label: 'Merchant Exposure', value: `~${CLAES_FINANCIAL.merchantExposure}% of Revenue` },
          { label: 'Offtake Tenor', value: `${CLAES_CONTRACTUAL.offtakeTenor} years` },
        ],
    },
    {
      category: PillarCategory.FINANCIAL,
      summary: 'Financial projections rely heavily on capturing arbitrage in volatile energy markets. The model shows a strong base case, but downside scenarios indicate potential for debt service coverage ratio breaches.',
      dataPoints: [
        { label: 'Total CAPEX', value: `£${(CLAES_CORE.totalCapex / 1000000)} Million` },
        { label: 'Projected IRR', value: `${CLAES_FINANCIAL.baseCaseProjectIRR}%` },
        { label: 'P50 DSCR', value: `${CLAES_FINANCIAL.p50_DSCR}x` },
      ],
    },
];

export const MOCK_PROJECT_CLAES: Project = {
  id: 'proj_claes_uk_2026',
  name: 'Trafford Compressed Liquid Air Energy Storage',
  description: 'A novel 50 MW long-duration energy storage project in the UK using cryogenic technology to store and release energy.',
  quantitativeCore: CLAES_CORE,
  quantitativeTechnical: CLAES_TECH,
  quantitativeFinancial: CLAES_FINANCIAL,
  quantitativeContractual: CLAES_CONTRACTUAL,
  pillars: claesPillars,
  redFlags: [
    {
      id: 'rf-claes-1',
      riskLevel: RiskLevel.HIGH,
      description: 'CASCADING RISK: IF the liquefaction system suffers a novel failure due to scale-up (Technical), AND the insurance policy excludes "Inherent Design Defects" (Contractual), THEN the resulting revenue loss will not be covered, causing a breach of the 1.15x DSCR covenant (Financial).',
      mitigation: 'A parametric insurance policy is being explored to cover efficiency drops below a 55% threshold.',
      sourcePillar: PillarCategory.TECHNICAL,
      probability: 0.25,
      costImpact: 30000000,
      insurable: true,
    },
    {
      id: 'rf-claes-2',
      riskLevel: RiskLevel.MEDIUM,
      description: 'CASCADING RISK: IF prolonged low price spreads occur in the UK power market (Market), THEN the 40% merchant revenue component will underperform (Financial), LEADING TO a drawdown on the Debt Service Reserve Account to maintain covenant compliance.',
      mitigation: 'The financial structure includes a 6-month debt service reserve account. Hedging strategies for a portion of the merchant exposure are being considered.',
      sourcePillar: PillarCategory.MARKET,
      probability: 0.40,
      costImpact: 15000000,
    },
  ],
  bankabilityScorecard: {
    completenessScore: 70,
    keyMetrics: [
        { label: 'Total CAPEX', value: '£150 Million' },
        { label: 'Projected IRR', value: '16.2%' },
        { label: 'DSCR (P50)', value: '1.4x' },
    ],
    highRiskFlags: 1,
    mediumRiskFlags: 1,
    lowRiskFlags: 0,
  },
  documentGapAnalysis: [
      { documentName: 'EPC Contract', status: 'Draft', sourceFile: 'CLAES_EPC_draft.pdf' },
      { documentName: 'Performance Warranty', status: 'Found', sourceFile: 'OEM_Warranty.pdf'},
      { documentName: 'Grid Interconnection Agreement', status: 'Found', sourceFile: 'Grid_Connection_UK.pdf' },
      { documentName: 'Environmental Permit', status: 'Missing' },
  ]
};
