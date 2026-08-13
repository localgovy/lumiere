export type Room = 'Main Dining Room' | "Chef's Counter";

export const ROOMS: Room[] = ['Main Dining Room', "Chef's Counter"];

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  hoursShort: string;
  hoursLines: { days: string; hours: string }[];
  mapsQuery: string;
}

export const LOCATIONS: Location[] = [
  {
    id: 'yorkville',
    name: 'Lumière Yorkville',
    address: '88 Scollard Street',
    city: 'Toronto',
    province: 'ON',
    postalCode: 'M5R 1G2',
    phone: '(416) 555-0188',
    hoursShort: 'Tue–Sun  5:30 pm – 11:00 pm',
    hoursLines: [
      { days: 'Tuesday – Thursday', hours: '5:30 pm – 10:00 pm' },
      { days: 'Friday – Saturday', hours: '5:30 pm – 11:00 pm' },
      { days: 'Sunday', hours: '5:00 pm – 9:30 pm' },
      { days: 'Monday', hours: 'Closed' },
    ],
    mapsQuery: '88 Scollard Street Toronto ON M5R 1G2',
  },
  {
    id: 'harbourfront',
    name: 'Lumière Harbourfront',
    address: '250 Queens Quay West',
    city: 'Toronto',
    province: 'ON',
    postalCode: 'M5J 2N2',
    phone: '(416) 555-0194',
    hoursShort: 'Wed–Sun  5:30 pm – 10:30 pm',
    hoursLines: [
      { days: 'Wednesday – Thursday', hours: '5:30 pm – 10:00 pm' },
      { days: 'Friday – Saturday', hours: '5:30 pm – 10:30 pm' },
      { days: 'Sunday', hours: '5:00 pm – 9:00 pm' },
      { days: 'Monday – Tuesday', hours: 'Closed' },
    ],
    mapsQuery: '250 Queens Quay West Toronto ON M5J 2N2',
  },
];

export const TIME_SLOTS = [
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
];
