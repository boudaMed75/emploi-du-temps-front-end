import { useState } from 'react';

const useEmployeFilters = (initialState = {}) => {
  const [filters, setFilters] = useState({
    nom: '',
    email: '',
    page: 0,
    size: 10,
    ...initialState,
  });

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters({
      nom: '',
      email: '',
      page: 0,
      size: 10,
    });
  };

  return {
    filters,
    updateFilter,
    resetFilters,
    setFilters, // Permet les mises à jour groupées si besoin
  };
};

export default useEmployeFilters;
