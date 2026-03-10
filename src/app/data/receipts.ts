import { Receipt, Character } from '../types/game';

export const characters: Character[] = [
  { name: 'Jennifer Chang', rank: 'Junior' },
  { name: 'Michael Torres', rank: 'Senior' },
  { name: 'Sarah Kim', rank: 'Junior' },
  { name: 'David Martinez', rank: 'Executive' },
  { name: 'Emily Roberts', rank: 'Senior' },
  { name: 'James Wilson', rank: 'Junior' },
  { name: 'Lisa Chen', rank: 'Senior' },
  { name: 'Robert Anderson', rank: 'Executive' },
  { name: 'Amanda Foster', rank: 'Junior' },
  { name: 'Kevin Park', rank: 'Senior' },
  { name: 'Michelle Lee', rank: 'Executive' },
  { name: 'Thomas Green', rank: 'Senior' },
  { name: 'Jessica Brown', rank: 'Junior' },
  { name: 'Christopher Davis', rank: 'Senior' },
  { name: 'Nicole Taylor', rank: 'Executive' },
];

const receiptTemplates = [
  { itemName: 'Taxi to Airport', category: 'Travel' as const, baseAmount: 42.50 },
  { itemName: 'Client Dinner', category: 'Entertainment' as const, baseAmount: 87.90 },
  { itemName: 'Office Supplies', category: 'Supplies' as const, baseAmount: 34.20 },
  { itemName: 'Hotel Stay', category: 'Travel' as const, baseAmount: 145.00 },
  { itemName: 'Team Happy Hour', category: 'Entertainment' as const, baseAmount: 78.50 },
  { itemName: 'Lunch Meeting', category: 'Meals' as const, baseAmount: 23.75 },
  { itemName: 'Uber Ride', category: 'Travel' as const, baseAmount: 18.30 },
  { itemName: 'Concert Tickets', category: 'Entertainment' as const, baseAmount: 120.00 },
  { itemName: 'Printer Paper', category: 'Supplies' as const, baseAmount: 15.99 },
  { itemName: 'Flight Booking', category: 'Travel' as const, baseAmount: 320.00 },
  { itemName: 'Business Lunch', category: 'Meals' as const, baseAmount: 45.80 },
  { itemName: 'Golf Outing', category: 'Entertainment' as const, baseAmount: 95.00 },
  { itemName: 'Parking Fee', category: 'Travel' as const, baseAmount: 12.00 },
  { itemName: 'Coffee Meeting', category: 'Meals' as const, baseAmount: 8.50 },
  { itemName: 'Rental Car', category: 'Travel' as const, baseAmount: 89.99 },
  { itemName: 'Dinner with Client', category: 'Meals' as const, baseAmount: 156.00 },
  { itemName: 'Conference Ticket', category: 'Travel' as const, baseAmount: 450.00 },
  { itemName: 'Team Building Event', category: 'Entertainment' as const, baseAmount: 210.00 },
  { itemName: 'Desk Accessories', category: 'Supplies' as const, baseAmount: 67.00 },
  { itemName: 'Breakfast Meeting', category: 'Meals' as const, baseAmount: 19.50 },
];

export const generateDailyReceipts = (day: number): Receipt[] => {
  const count = 10; // Fixed 10 receipts for Day 1
  const receipts: Receipt[] = [];
  
  for (let i = 0; i < count; i++) {
    // Receipt #7 is always Chloe's lunch at $32.00
    if (i === 6) {
      receipts.push({
        id: day * 100 + i,
        employeeName: 'Chloe Martinez',
        rank: 'Junior',
        itemName: 'Team Lunch',
        category: 'Meals',
        amount: 32.00,
        requiresClient: false,
      });
    } else {
      const character = characters[Math.floor(Math.random() * characters.length)];
      const template = receiptTemplates[Math.floor(Math.random() * receiptTemplates.length)];
      const variance = 0.7 + Math.random() * 0.6; // 70% to 130% of base
      
      receipts.push({
        id: day * 100 + i,
        employeeName: character.name,
        rank: character.rank,
        itemName: template.itemName,
        category: template.category,
        amount: Math.round(template.baseAmount * variance * 100) / 100,
        requiresClient: Math.random() > 0.7,
      });
    }
  }
  
  return receipts;
};