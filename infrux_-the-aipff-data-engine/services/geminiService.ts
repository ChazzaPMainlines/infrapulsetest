
import { GoogleGenAI } from "@google/genai";
import { Project, PillarCategory, RiskLevel, RedFlag, PillarDataPoint, Pillar, ChatMessage } from '../types';

// This is a placeholder for the actual API key which would be set in an environment variable.
const API_KEY = process.env.API_KEY;

// NOTE: In a real application, the GoogleGenAI instance would be initialized once.
// We are simulating its usage here. For this mock, we won't actually make API calls.
// const ai = new GoogleGenAI({ apiKey: API_KEY });

const MOCK_LATENCY = (min = 1000, max = 2500) => new Promise(resolve => setTimeout(resolve, Math.random() * (max - min) + min));

/*
================================================================================
AIPFF QUANTITATIVE RISK ENGINE - CASCADING RISK LOGIC (PSEUDOCODE BLUEPRINT)
================================================================================
This logic will be implemented in the backend service that calls Gemini.
The goal is to move beyond simple data extraction to proactive, interconnected
risk identification.

// --- RISK CHAIN 1: Efficiency-to-Default Cascade ---
FUNCTION checkEfficiencyRisk(project: Project): RiskFlag | null {
    IF (project.technical.efficiency.actual < project.technical.efficiency.guaranteedEfficiency) {
        const revenueLoss = calculateRevenueLoss(project);
        const ldPayout = project.core.totalCapex * project.technical.efficiency.performanceLdCap;
        
        IF (revenueLoss > ldPayout) {
            const newDSCR = calculateNewDSCR(project, revenueLoss - ldPayout);
            IF (newDSCR < project.financial.dscrCovenant) {
                RETURN new RiskFlag({
                    level: "HIGH",
                    description: `Breach of DSCR covenant (${project.financial.dscrCovenant}x) possible. Performance shortfall revenue loss of ($${revenueLoss}) exceeds the performance LD cap payout of ($${ldPayout}).`,
                    financialImpact: revenueLoss - ldPayout
                });
            }
        }
    }
    RETURN null;
}

// --- RISK CHAIN 2: Degradation-vs-Warranty Gap ---
FUNCTION checkDegradationRisk(project: Project, year: number): RiskFlag | null {
    const modeledRate = project.technical.degradation.modeledCurve.find(p => p.year === year)?.rate;
    const warrantedRate = project.technical.degradation.warrantedCap.find(p => p.year === year)?.rate;

    IF (modeledRate > warrantedRate) {
        RETURN new RiskFlag({
            level: "MEDIUM",
            description: `In year ${year}, modeled degradation (${modeledRate}%) exceeds warranted cap (${warrantedRate}%). This creates an unhedged revenue gap.`,
            financialImpact: calculateUnhedgedRevenueLoss(project, modeledRate - warrantedRate)
        });
    }
    RETURN null;
}

// --- RISK CHAIN 3: Yield-Uncertainty-Default ---
FUNCTION checkYieldRisk(project: Project): RiskFlag | null {
    // Check if revenue under P99 conditions can still service debt
    const p99_Revenue = calculateRevenue(project.technical.yield.p99_yield);
    const debtService = calculateDebtService(project);
    const p99_DSCR = p99_Revenue / debtService;

    IF (p99_DSCR < project.financial.dscrCovenant) {
        RETURN new RiskFlag({
            level: "HIGH",
            description: `Under a P99 yield scenario, the calculated DSCR of ${p99_DSCR.toFixed(2)}x would breach the ${project.financial.dscrCovenant}x covenant, indicating a high risk of default in low-resource years.`,
            financialImpact: debtService - p99_Revenue
        });
    }
    RETURN null;
}

// --- RISK CHAIN 4: Insurance-Exclusion-Mismatch ---
FUNCTION checkInsuranceMismatch(project: Project): RiskFlag | null {
    const keyTechRisk = "Inherent Design Defects"; // Example primary risk for a FOAK tech
    IF (project.contractual.insurancePolicyExclusions.includes(keyTechRisk)) {
        RETURN new RiskFlag({
            level: "HIGH",
            description: `The primary technical risk for this FOAK technology, '${keyTechRisk}', is explicitly excluded from the insurance policy. A failure related to this would be a full financial loss.`,
            financialImpact: project.core.totalCapex // Potential for full asset loss
        });
    }
    RETURN null;
}

// --- RISK CHAIN 5: Merchant-Exposure-Volatility ---
FUNCTION checkMerchantRisk(project: Project, marketVolatility: float): RiskFlag | null {
    IF (project.financial.merchantExposure > 0.3 && marketVolatility > 0.5) { // High exposure and high volatility
        RETURN new RiskFlag({
            level: "MEDIUM",
            description: `With ${project.financial.merchantExposure * 100}% merchant exposure, high market volatility could lead to significant revenue shortfalls and stress on the Debt Service Reserve Account.`,
            financialImpact: calculatePotentialRevenueShortfall(project, marketVolatility)
        });
    }
    RETURN null;
}
================================================================================
*/


// Simulate document analysis and structuring
export const analyzeDocuments = async (files: FileList, currentProject: Project): Promise<Project> => {
  console.log(`Simulating Gemini analysis for ${files.length} documents...`);
  await MOCK_LATENCY(2000, 4000);

  // This is a mock response. A real implementation would:
  // 1. Convert PDFs/docs to text.
  // 2. Send text chunks to Gemini with a detailed prompt to extract data for the quantitative schema.
  // 3. Use a JSON schema to ensure the response is structured correctly.
  
  const updatedPillars = currentProject.pillars.map(pillar => {
    if (pillar.category === PillarCategory.TECHNICAL) {
        const newDataPoint: PillarDataPoint = { label: 'AI Verified TRL', value: currentProject.quantitativeTechnical.technologyReadinessLevel };
        return { ...pillar, dataPoints: [...pillar.dataPoints, newDataPoint] };
    }
    return pillar;
  });

  const newRedFlag: RedFlag = {
    id: `rf-new-${Date.now()}`,
    riskLevel: RiskLevel.MEDIUM,
    description: `CASCADING RISK: Analysis of '${files[0].name}' reveals a potential 1-month delay in equipment delivery (Counterparty), which could push project completion into a period of lower seasonal energy prices (Market), impacting initial revenue projections (Financial).`,
    mitigation: 'Recommend building in a 2-week buffer to the construction timeline and confirming alternative supplier availability.',
    sourcePillar: PillarCategory.COUNTERPARTY,
    probability: 0.35,
    costImpact: 12000000,
  };

  return {
    ...currentProject,
    pillars: updatedPillars,
    redFlags: [...currentProject.redFlags, newRedFlag],
  };
};

// Simulate answering a query based on project context
export const queryProject = async (query: string, project: Project): Promise<ChatMessage> => {
  console.log(`Simulating Gemini query: "${query}"`);
  await MOCK_LATENCY(1500, 3000);

  // In a real implementation, this would send the query and a summarized
  // version of the project's quantitative data to Gemini.
  const context = `
    Project: ${project.name}. 
    Description: ${project.description}.
    Data: ${JSON.stringify({ core: project.quantitativeCore, tech: project.quantitativeTechnical, fin: project.quantitativeFinancial })}
    Red Flags: ${JSON.stringify(project.redFlags)}
  `;

  // Mock responses based on keywords in the query
  let responseText = "I am processing the data to answer your query. ";
  if (query.toLowerCase().includes("degradation")) {
      const modeled = project.quantitativeTechnical.degradation.modeledCurve.find(p => p.year === 5)?.rate || 0;
      const warranted = project.quantitativeTechnical.degradation.warrantedCap.find(p => p.year === 5)?.rate || 0;
      responseText = `In year 5, the modeled degradation is ${modeled * 100}%, which is within the warranted cap of ${warranted * 100}%. This indicates the performance warranty provides adequate coverage for the expected degradation during this period.`;
  } else if (query.toLowerCase().includes("p99")) {
       responseText = `The P99 yield estimate is ${project.quantitativeTechnical.yield.p99_yield.toLocaleString()} units. Our analysis indicates that under this low-resource scenario, the project's DSCR would be close to the covenant, representing a key risk during commissioning.`;
  } else if (query.toLowerCase().includes("offtake")) {
      const offtakePillar = project.pillars.find(p => p.category === PillarCategory.MARKET);
      responseText = offtakePillar?.summary || "Offtake information is being analyzed.";
  } else {
      responseText = "I have analyzed the provided documents and can confirm the project's financial viability appears to be within acceptable parameters for this asset class. Please ask a more specific question for detailed insights."
  }
  
  return {
    id: `ai-msg-${Date.now()}`,
    sender: 'ai',
    text: responseText,
    sources: ['Project Overview.pdf', 'Financial Model.xlsx'],
  };
};
