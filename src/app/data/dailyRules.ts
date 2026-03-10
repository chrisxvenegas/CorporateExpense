import { DailyRule } from '../types/game';

export const dailyRuleSets: DailyRule[][] = [
  // Day 1
  [
    {
      description: 'APPROVE Travel expenses under $50',
      evaluate: (receipt, approved) => {
        if (receipt.category === 'Travel' && receipt.amount < 50) {
          return approved;
        }
        return true; // Not applicable
      },
    },
    {
      description: 'REJECT all Entertainment expenses',
      evaluate: (receipt, approved) => {
        if (receipt.category === 'Entertainment') {
          return !approved;
        }
        return true; // Not applicable
      },
    },
  ],
  // Day 2
  [
    {
      description: 'APPROVE Meals under $30 for Junior rank only',
      evaluate: (receipt, approved) => {
        if (receipt.category === 'Meals' && receipt.rank === 'Junior' && receipt.amount < 30) {
          return approved;
        }
        if (receipt.category === 'Meals' && receipt.rank === 'Junior' && receipt.amount >= 30) {
          return !approved;
        }
        return true;
      },
    },
    {
      description: 'REJECT Travel over $100',
      evaluate: (receipt, approved) => {
        if (receipt.category === 'Travel' && receipt.amount > 100) {
          return !approved;
        }
        return true;
      },
    },
  ],
  // Day 3
  [
    {
      description: 'APPROVE Executive rank expenses under $200',
      evaluate: (receipt, approved) => {
        if (receipt.rank === 'Executive' && receipt.amount < 200) {
          return approved;
        }
        if (receipt.rank === 'Executive' && receipt.amount >= 200) {
          return !approved;
        }
        return true;
      },
    },
    {
      description: 'REJECT Supplies over $50 for non-Executive ranks',
      evaluate: (receipt, approved) => {
        if (receipt.category === 'Supplies' && receipt.rank !== 'Executive' && receipt.amount > 50) {
          return !approved;
        }
        return true;
      },
    },
  ],
];
