import type { Room } from './locations';

export interface Reservation {
  id: string;
  locationId: string;
  partySize: number;
  reservedAt: string;
  displayDate: string;
  room: Room | string;
  status: 'confirmed' | 'cancelled' | 'completed';
}

export const DEMO_GUEST = {
  displayName: 'Noah Khan',
  memberSince: '2022',
  loyaltyPts: 12450,
  tier: 'Platinum Gastronome',
  nextTier: 'Diamond',
  ptsToNext: 2550,
  tierProgress: 0.8,
};

export const DEMO_RESERVATION: Reservation = {
  id: 'demo-res-1',
  locationId: 'yorkville',
  partySize: 2,
  reservedAt: '2026-10-24T20:00:00',
  displayDate: 'Oct 24, 8:00 PM',
  room: 'Main Dining Room',
  status: 'confirmed',
};

export const DEMO_ORDERS = [
  {
    id: 'demo-ord-1',
    confirmation_code: 'LUM-7K2Q',
    status: 'completed' as const,
    total: 103.2,
    created_at: '2026-07-12T19:40:00',
    items: 'Scallop Crudo ×2, White Chocolate Sphere',
  },
];
