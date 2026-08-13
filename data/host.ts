import type { ImageSourcePropType } from 'react-native';
import type { Room } from './locations';

export interface HostSpace {
  id: string;
  numeral: string;
  name: string;
  seats: string;
  priceFrom: number;
  blurb: string;
  detail: string;
  image: ImageSourcePropType;
  room: Room | string;
}

export interface HostedEvening {
  id: string;
  date: string;
  iso: string;
  title: string;
  seatsLeft: number;
  price: number;
  note: string;
}

export const HOST_SPACES: HostSpace[] = [
  {
    id: 'counter',
    numeral: '01',
    name: "Chef's Counter",
    seats: '8 seats',
    priceFrom: 185,
    blurb: 'Eight seats at the chef’s counter. One kitchen, the tasting as it leaves the stove.',
    detail: 'Tuesday–Saturday. 7:30 pm seating. Wine pairing included.',
    image: require('../assets/gallery/plating.jpg'),
    room: "Chef's Counter",
  },
  {
    id: 'salon',
    numeral: '02',
    name: 'The Salon',
    seats: '12–24 guests',
    priceFrom: 2400,
    blurb: 'A private room off the main dining floor. Birthdays, closings, the table you do not share.',
    detail: 'Minimum spend $2,400. Custom menu with 72 hours’ notice.',
    image: require('../assets/gallery/dining-room.jpg'),
    room: 'Main Dining Room',
  },
];

export const HOSTED_EVENINGS: HostedEvening[] = [
  {
    id: 'e1',
    date: '8 Nov',
    iso: '2026-11-08T19:30:00',
    title: 'White truffle, one night',
    seatsLeft: 6,
    price: 295,
    note: 'Piedmont, shaved at the table. Counter only.',
  },
  {
    id: 'e2',
    date: '22 Nov',
    iso: '2026-11-22T17:00:00',
    title: 'Champagne Sunday',
    seatsLeft: 14,
    price: 165,
    note: 'Grower bottles, four pours, a shorter menu.',
  },
  {
    id: 'e3',
    date: '12 Dec',
    iso: '2026-12-12T19:00:00',
    title: 'Game & claret',
    seatsLeft: 10,
    price: 220,
    note: 'Salon buyout available for the evening.',
  },
];
