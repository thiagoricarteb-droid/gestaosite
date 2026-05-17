export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  path: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum CalculationType {
  SIMPLE = 'SIMPLE',
  PRESUMED = 'PRESUMED',
  REAL = 'REAL'
}

export interface SimulationResult {
  currentTax: number;
  optimizedTax: number;
  savings: number;
  monthlySavings: number;
}
