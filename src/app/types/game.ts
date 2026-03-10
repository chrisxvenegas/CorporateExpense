export interface Receipt {
  id: number;
  employeeName: string;
  rank: 'Junior' | 'Senior' | 'Executive';
  itemName: string;
  category: 'Travel' | 'Meals' | 'Supplies' | 'Entertainment';
  amount: number;
  requiresClient: boolean;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  cost: number;
  purchased: boolean;
}

export type GameState = 'briefing' | 'active' | 'evaluation' | 'skills' | 'narrative';

export interface GameStats {
  correctDecisions: number;
  totalProcessed: number;
  playerXP: number;
  currentLevel: number;
  skillPoints: number;
  currentDay: number;
}

export interface DailyRule {
  description: string;
  evaluate: (receipt: Receipt, approved: boolean) => boolean;
}

export interface Character {
  name: string;
  rank: 'Junior' | 'Senior' | 'Executive';
}