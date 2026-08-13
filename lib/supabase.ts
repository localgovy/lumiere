import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};

const storage = Platform.OS === 'web' ? AsyncStorage : ExpoSecureStoreAdapter;

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    flowType: 'pkce',
  },
});

export type Tables = {
  profiles: {
    id: string;
    display_name: string | null;
    avatar_url: string | null;
    loyalty_pts: number;
    notif_promo: boolean;
    notif_order: boolean;
    created_at: string;
  };
  orders: {
    id: string;
    user_id: string;
    confirmation_code: string;
    status: 'processing' | 'ready' | 'completed' | 'cancelled';
    subtotal: number;
    discount_amt: number;
    tax: number;
    gratuity: number;
    total: number;
    promo_code: string | null;
    dietary_note: string | null;
    created_at: string;
  };
  order_items: {
    id: string;
    order_id: string;
    product_id: string;
    name: string;
    brand: string | null;
    price: number;
    qty: number;
  };
  favourites: {
    id: string;
    user_id: string;
    product_id: string;
    created_at: string;
  };
  loyalty_transactions: {
    id: string;
    user_id: string;
    order_id: string | null;
    type: 'earn' | 'redeem' | 'adjust' | 'expire';
    pts: number;
    balance: number;
    note: string | null;
    created_at: string;
  };
  reservations: {
    id: string;
    user_id: string;
    location_id: string;
    party_size: number;
    reserved_at: string;
    room: string;
    status: 'confirmed' | 'cancelled' | 'completed';
    created_at: string;
  };
};
