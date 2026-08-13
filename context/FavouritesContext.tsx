import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

interface FavouritesContextValue {
  favourites: Set<string>;
  toggle: (dishId: string) => void;
  isFavourite: (dishId: string) => boolean;
}

const FavouritesContext = createContext<FavouritesContextValue | null>(null);

export function FavouritesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [favourites, setFavourites] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) {
      setFavourites(new Set());
      return;
    }
    supabase
      .from('favourites')
      .select('product_id')
      .eq('user_id', user.id)
      .then(({ data }) => {
        if (data) {
          setFavourites(new Set(data.map((r) => r.product_id)));
        }
      });
  }, [user]);

  const toggle = useCallback(
    (dishId: string) => {
      setFavourites((prev) => {
        const next = new Set(prev);
        if (next.has(dishId)) {
          next.delete(dishId);
          if (user) {
            supabase
              .from('favourites')
              .delete()
              .eq('user_id', user.id)
              .eq('product_id', dishId);
          }
        } else {
          next.add(dishId);
          if (user) {
            supabase.from('favourites').insert({ user_id: user.id, product_id: dishId });
          }
        }
        return next;
      });
    },
    [user],
  );

  const isFavourite = useCallback((dishId: string) => favourites.has(dishId), [favourites]);

  return (
    <FavouritesContext.Provider value={{ favourites, toggle, isFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within FavouritesProvider');
  return ctx;
}
