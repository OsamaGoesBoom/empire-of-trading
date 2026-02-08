import { create } from 'zustand';

interface Business {
  id: string;
  name: string;
  cost: number;
  income: number;
  level: number;
}

interface GameState {
  money: number;
  businesses: Business[];
  buyBusiness: (id: string) => void;
  tick: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  money: 1000,
  businesses: [
    { id: '1', name: 'Coffee Shop', cost: 500, income: 10, level: 0 },
    { id: '2', name: 'Car Dealership', cost: 5000, income: 150, level: 0 },
    { id: '3', name: 'Tech Bank', cost: 50000, income: 2000, level: 0 },
  ],
  buyBusiness: (id) => set((state) => {
    const biz = state.businesses.find(b => b.id === id);
    if (biz && state.money >= biz.cost) {
      return {
        money: state.money - biz.cost,
        businesses: state.businesses.map(b => 
          b.id === id ? { ...b, level: b.level + 1, cost: Math.floor(b.cost * 1.5) } : b
        )
      };
    }
    return state;
  }),
  tick: () => set((state) => ({
    money: state.money + state.businesses.reduce((acc, b) => acc + (b.income * b.level), 0)
  }))
}));
