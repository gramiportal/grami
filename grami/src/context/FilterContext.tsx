import React, { createContext, useContext, useState, ReactNode } from 'react';

interface RefugioFilters {
  status: 'sale' | 'rent' | 'all';
  type: string[];
  minPrice: number;
  maxPrice: number;
  bedrooms: number | null;
  suites: number | null;
  parking: number | null;
  furnished: boolean | null;
  petFriendly: boolean | null;
}

interface AmbientacaoFilters {
  category: string[];
  minPrice: number;
  maxPrice: number;
  style: string[];
}

interface FilterContextType {
  refugioFilters: RefugioFilters;
  ambientacaoFilters: AmbientacaoFilters;
  setRefugioFilters: React.Dispatch<React.SetStateAction<RefugioFilters>>;
  setAmbientacaoFilters: React.Dispatch<React.SetStateAction<AmbientacaoFilters>>;
  isFilterDrawerOpen: boolean;
  setIsFilterDrawerOpen: (open: boolean) => void;
  resetRefugioFilters: () => void;
  resetAmbientacaoFilters: () => void;
}

const initialRefugioFilters: RefugioFilters = {
  status: 'all',
  type: [],
  minPrice: 0,
  maxPrice: 5000000,
  bedrooms: null,
  suites: null,
  parking: null,
  furnished: null,
  petFriendly: null,
};

const initialAmbientacaoFilters: AmbientacaoFilters = {
  category: [],
  minPrice: 0,
  maxPrice: 20000,
  style: [],
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [refugioFilters, setRefugioFilters] = useState<RefugioFilters>(initialRefugioFilters);
  const [ambientacaoFilters, setAmbientacaoFilters] = useState<AmbientacaoFilters>(initialAmbientacaoFilters);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const resetRefugioFilters = () => setRefugioFilters(initialRefugioFilters);
  const resetAmbientacaoFilters = () => setAmbientacaoFilters(initialAmbientacaoFilters);

  return (
    <FilterContext.Provider
      value={{
        refugioFilters,
        ambientacaoFilters,
        setRefugioFilters,
        setAmbientacaoFilters,
        isFilterDrawerOpen,
        setIsFilterDrawerOpen,
        resetRefugioFilters,
        resetAmbientacaoFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}
