export type BillingCycle = 'monthly' | 'annual';

export interface LeadItem {
  id: number;
  company: string;
  contact: string;
  amount: number;
  stage: 0 | 1 | 2;
}

export interface LeadModalState {
  isOpen: boolean;
  planName: string;
  billing: BillingCycle;
}
