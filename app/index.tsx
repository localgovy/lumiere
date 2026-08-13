import { useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import theme from '../theme';

const SCREENSHOT_MODE =
  process.env.EXPO_PUBLIC_SCREENSHOT_MODE === '1' || Platform.OS === 'web';

export default function SplashScreen() {
  const router = useRouter();
  const { session, loading } = useAuth();

  useEffect(() => {
    if (loading && !SCREENSHOT_MODE) return;
    const timer = setTimeout(() => {
      if (SCREENSHOT_MODE) {
        router.replace('/(tabs)/home');
        return;
      }
      router.replace(session ? '/(tabs)/home' : '/login');
    }, 1400);
    return () => clearTimeout(timer);
  }, [loading, session, router]);

  return (
    <View style={styles.container}>
      <Text style={styles.wordmark}>LUMIÈRE</Text>
      <Text style={styles.sub}>HAUTE CUISINE</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  wordmark: {
    fontFamily: theme.fonts.serif,
    fontSize: 36,
    letterSpacing: 8,
    color: theme.colors.deepCharcoal,
  },
  sub: {
    ...theme.typography.label,
    fontSize: 11,
    color: theme.colors.primary,
    letterSpacing: 4,
  },
});
