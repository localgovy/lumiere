import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LOCATIONS, type Location } from '../data/locations';

const LOCATION_KEY = '@lumiere_selected_location';

interface LocationContextValue {
  location: Location;
  setLocation: (location: Location) => void;
}

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocationState] = useState<Location>(LOCATIONS[0]);

  useEffect(() => {
    AsyncStorage.getItem(LOCATION_KEY).then((id) => {
      if (id) {
        const found = LOCATIONS.find((s) => s.id === id);
        if (found) setLocationState(found);
      }
    });
  }, []);

  function setLocation(s: Location) {
    setLocationState(s);
    AsyncStorage.setItem(LOCATION_KEY, s.id);
  }

  return (
    <LocationContext.Provider value={{ location, setLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within LocationProvider');
  return ctx;
}
