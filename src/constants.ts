import { FinancialProduct } from './types';

export const PRODUCTS: FinancialProduct[] = [
  {
    id: 'l1',
    type: 'loan',
    provider: 'Standard Bank',
    title: 'Personal Loan',
    amount: 'Up to R300,000',
    rate: 'From 12.5%p.a.',
    features: ['Fixed repayments', 'Approval in 24h', 'No hidden fees']
  },
  {
    id: 'l2',
    type: 'loan',
    provider: 'Nedbank',
    title: 'Consolidation Loan',
    amount: 'Up to R500,000',
    rate: 'From 11.2%p.a.',
    features: ['Lower monthly payments', 'Up to 72 months', 'Debt management support']
  },
  {
    id: 'c1',
    type: 'card',
    provider: 'FNB',
    title: 'Aspire Credit Card',
    amount: 'R5,000 - R100,000',
    rate: 'Competitive Rates',
    features: ['Ebucks rewards', 'Comprehensive insurance', 'Zero monthly fees']
  },
  {
    id: 'dr1',
    type: 'debt_relief',
    provider: 'ThinkCredit Relief',
    title: 'Debt Rescue Plan',
    features: ['Reduce payments by 50%', 'Legal protection', 'Credit repair included']
  }
];
