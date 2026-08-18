export interface FinancialData {
  income: number;
  housing: number;
  food: number;
  transport: number;
  leisure: number;
  other: number;
  goal: string;
  goalValue: number;
}

export interface Diagnosis {
  summary: string;
  savings: number;
  percentage: number;
  level: "Excelente" | "Saudável" | "Atenção" | "Crítico";
  suggestions: string[];
}

export interface Simulation extends FinancialData {
  id: string;
  createdAt: string;
  diagnosis: Diagnosis;
}
