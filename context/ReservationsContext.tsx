import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { DEMO_RESERVATION, type Reservation } from '../data/demo';

export type { Reservation };

const SCREENSHOT_MODE =
  process.env.EXPO_PUBLIC_SCREENSHOT_MODE === '1' || Platform.OS === 'web';

interface ReservationsContextValue {
  reservations: Reservation[];
  upcoming: Reservation | null;
  addReservation: (input: Omit<Reservation, 'id' | 'status'>) => Promise<Reservation>;
  cancelReservation: (id: string) => Promise<void>;
}

const ReservationsContext = createContext<ReservationsContextValue | null>(null);

function formatDisplay(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function ReservationsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [reservations, setReservations] = useState<Reservation[]>(
    SCREENSHOT_MODE ? [DEMO_RESERVATION] : [],
  );

  useEffect(() => {
    if (SCREENSHOT_MODE || !user) return;
    supabase
      .from('reservations')
      .select('*')
      .eq('user_id', user.id)
      .order('reserved_at', { ascending: true })
      .then(({ data }) => {
        if (!data) return;
        setReservations(
          data.map((r) => ({
            id: r.id,
            locationId: r.location_id,
            partySize: r.party_size,
            reservedAt: r.reserved_at,
            displayDate: formatDisplay(r.reserved_at),
            room: r.room,
            status: r.status,
          })),
        );
      });
  }, [user]);

  const addReservation = useCallback(
    async (input: Omit<Reservation, 'id' | 'status'>) => {
      const local: Reservation = {
        ...input,
        id: `local-${Date.now()}`,
        status: 'confirmed',
        displayDate: input.displayDate || formatDisplay(input.reservedAt),
      };

      if (SCREENSHOT_MODE || !user) {
        setReservations((prev) => [local, ...prev.filter((r) => r.status === 'confirmed')]);
        return local;
      }

      const { data, error } = await supabase
        .from('reservations')
        .insert({
          user_id: user.id,
          location_id: input.locationId,
          party_size: input.partySize,
          reserved_at: input.reservedAt,
          room: input.room,
          status: 'confirmed',
        })
        .select('id')
        .single();

      if (error) throw error;
      const saved = { ...local, id: data.id };
      setReservations((prev) => [saved, ...prev]);
      return saved;
    },
    [user],
  );

  const cancelReservation = useCallback(
    async (id: string) => {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'cancelled' as const } : r)),
      );
      if (SCREENSHOT_MODE || !user) return;
      await supabase.from('reservations').update({ status: 'cancelled' }).eq('id', id);
    },
    [user],
  );

  const upcoming =
    reservations.find((r) => r.status === 'confirmed' && new Date(r.reservedAt) >= new Date()) ??
    reservations.find((r) => r.status === 'confirmed') ??
    null;

  return (
    <ReservationsContext.Provider
      value={{ reservations, upcoming, addReservation, cancelReservation }}
    >
      {children}
    </ReservationsContext.Provider>
  );
}

export function useReservations() {
  const ctx = useContext(ReservationsContext);
  if (!ctx) throw new Error('useReservations must be used within ReservationsProvider');
  return ctx;
}
