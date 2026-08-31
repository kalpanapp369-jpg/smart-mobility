import { createContext, useContext, useEffect, useState } from 'react';
import { CITIES, DEFAULT_CITY_ID, getCityById } from '@/constants/citiesData';

const CityContext = createContext(null);

const STORAGE_CITY_KEY = 'routewise_active_city';

export function CityProvider({ children }) {
  const [cityId, setCityId] = useState(() => {
    const saved = localStorage.getItem(STORAGE_CITY_KEY);
    return saved && CITIES.some((c) => c.id === saved) ? saved : DEFAULT_CITY_ID;
  });

  const city = getCityById(cityId);

  function selectCity(newCityId) {
    if (CITIES.some((c) => c.id === newCityId)) {
      setCityId(newCityId);
      localStorage.setItem(STORAGE_CITY_KEY, newCityId);
    }
  }

  return (
    <CityContext.Provider
      value={{
        city,
        cityId,
        cities: CITIES,
        selectCity,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error('useCity must be used within a CityProvider');
  }
  return context;
}
