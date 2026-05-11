
export interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  idNumber: string;
  employmentStatus: 'employed' | 'self-employed' | 'unemployed' | 'pensioner';
  monthlyIncome: number;
  phone: string;
}

export interface FinancialProduct {
  id: string;
  type: 'loan' | 'card' | 'insurance' | 'debt_relief';
  provider: string;
  title: string;
  amount?: string;
  rate?: string;
  features: string[];
}
