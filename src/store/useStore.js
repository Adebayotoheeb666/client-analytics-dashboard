import { create } from 'zustand';
import { MOCK_DATA } from '../data/mockData';

export const useStore = create((set) => ({
  dateRange: '7d', // '7d' | '30d' | '90d'
  userRole: 'admin', // 'admin' | 'viewer'
  isAuthenticated: true,
  userEmail: 'demo@client.com',
  isExporting: false,

  setDateRange: (range) => set({ dateRange: range }),
  setUserRole: (role) => set({ userRole: role }),
  setIsAuthenticated: (auth) => set({ isAuthenticated: auth }),
  setIsExporting: (exporting) => set({ isExporting: exporting }),

  getCurrentData: () => {
    return MOCK_DATA[useStore.getState().dateRange] || MOCK_DATA['7d'];
  },
}));
