import { useEffect, useState } from 'react';
import { requireOptionalNativeModule } from 'expo';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Platform } from 'react-native';
import { useFonts } from 'expo-font';
import {
  Newsreader_400Regular,
  Newsreader_400Regular_Italic,
  Newsreader_500Medium,
  Newsreader_600SemiBold,
} from '@expo-google-fonts/newsreader';
import {
  HankenGrotesk_400Regular,
  HankenGrotesk_500Medium,
  HankenGrotesk_600SemiBold,
  HankenGrotesk_700Bold,
} from '@expo-google-fonts/hanken-grotesk';
import { CartProvider } from '../context/CartContext';
import { FavouritesProvider } from '../context/FavouritesContext';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { LocationProvider } from '../context/LocationContext';
import { AIAssistantProvider } from '../context/AIAssistantContext';
import { ReservationsProvider } from '../context/ReservationsContext';
import AIAssistantSheet from '../components/AIAssistantSheet';
import WebPhoneFrame, { shouldUsePhoneFrame } from '../components/WebPhoneFrame';
import theme from '../theme';

export const SCREENSHOT_MODE =
  process.env.EXPO_PUBLIC_SCREENSHOT_MODE === '1' || Platform.OS === 'web';

if (SCREENSHOT_MODE) {
  requireOptionalNativeModule('DevMenuPreferences')?.setPreferencesAsync({
    showFloatingActionButton: false,
  });
}

function ProtectedRoute() {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading || SCREENSHOT_MODE) return;
    const seg0 = segments[0] as string | undefined;
    const inTabGroup = seg0 === '(tabs)';
    const inLogin = seg0 === 'login';
    const inApp = inTabGroup || seg0 === 'checkout' || seg0 === 'host';
    if (!session && inApp) router.replace('/login');
    else if (session && inLogin) router.replace('/(tabs)/home');
  }, [session, loading, segments, router]);

  return null;
}

function AppRoot() {
  const [fontTimeout, setFontTimeout] = useState(false);
  const [fontsLoaded] = useFonts({
    Newsreader_400Regular,
    Newsreader_400Regular_Italic,
    Newsreader_500Medium,
    Newsreader_600SemiBold,
    HankenGrotesk_400Regular,
    HankenGrotesk_500Medium,
    HankenGrotesk_600SemiBold,
    HankenGrotesk_700Bold,
  });

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const id = 'lumiere-web-input-fonts';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `
      input::placeholder, textarea::placeholder {
        font-family: inherit !important;
        letter-spacing: inherit;
      }
    `;
    document.head.appendChild(style);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setFontTimeout(true), 2500);
    return () => clearTimeout(t);
  }, []);

  if (!fontsLoaded && !fontTimeout) {
    return <View style={{ flex: 1, backgroundColor: theme.colors.background }} />;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <AuthProvider>
        <LocationProvider>
          <CartProvider>
            <FavouritesProvider>
              <ReservationsProvider>
                <AIAssistantProvider>
                  <ProtectedRoute />
                  <StatusBar style="dark" />
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: { backgroundColor: theme.colors.background },
                    }}
                  >
                    <Stack.Screen name="index" />
                    <Stack.Screen name="login" />
                    <Stack.Screen name="(tabs)" />
                    <Stack.Screen name="checkout" options={{ animation: 'slide_from_right' }} />
                    <Stack.Screen name="host" options={{ animation: 'slide_from_right' }} />
                  </Stack>
                  <AIAssistantSheet />
                </AIAssistantProvider>
              </ReservationsProvider>
            </FavouritesProvider>
          </CartProvider>
        </LocationProvider>
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  const [phoneFrame, setPhoneFrame] = useState(shouldUsePhoneFrame);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    const sync = () => setPhoneFrame(shouldUsePhoneFrame());
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  if (phoneFrame) {
    return <WebPhoneFrame />;
  }

  return <AppRoot />;
}
