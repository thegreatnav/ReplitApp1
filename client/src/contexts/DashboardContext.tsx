import { createContext, useContext, useState, ReactNode } from 'react';
import type { DashboardFilters } from '@shared/schema';

interface DashboardContextType {
  filters: DashboardFilters;
  setFilters: (filters: Partial<DashboardFilters>) => void;
  clearFilters: () => void;
  isFiltered: boolean;
}

const defaultFilters: DashboardFilters = {
  platform: 'all',
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [filters, setFiltersState] = useState<DashboardFilters>(defaultFilters);

  const setFilters = (newFilters: Partial<DashboardFilters>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }));
  };

  const clearFilters = () => {
    setFiltersState(defaultFilters);
  };

  const isFiltered = Object.keys(filters).some(key => {
    const value = filters[key as keyof DashboardFilters];
    return value && value !== 'all' && value !== '';
  });

  return (
    <DashboardContext.Provider value={{
      filters,
      setFilters,
      clearFilters,
      isFiltered,
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}