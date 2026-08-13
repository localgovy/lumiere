import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useAuth } from '../context/AuthContext';
import Ornament from '../components/Ornament';
import theme from '../theme';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const { signInWithIdToken } = useAuth();
  const [loading, setLoading] = useState(false);

  const [_request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  useEffect(() => {
    if (response?.type === 'success') {
      const idToken = response.authentication?.idToken;
      if (idToken) {
        setLoading(true);
        signInWithIdToken(idToken)
          .catch((err: unknown) => {
            const msg = err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
            Alert.alert('Sign-in Error', msg);
          })
          .finally(() => setLoading(false));
      }
    } else if (response?.type === 'error') {
      Alert.alert('Sign-in Error', response.error?.message ?? 'Google sign-in failed.');
    }
  }, [response, signInWithIdToken]);

  async function handleGoogle() {
    if (loading) return;
    await promptAsync();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.folio}>Yorkville  ·  Est. 2018</Text>
      <Text style={styles.wordmark}>LUMIÈRE</Text>
      <Text style={styles.tagline}>Reserve a table, or order ahead for pickup.</Text>

      <Ornament style={styles.orn} />

      <Text style={styles.lede}>
        Sign in to reserve a table, place a pickup order, and save your preferences.
      </Text>

      <TouchableOpacity
        style={[styles.googleBtn, loading && styles.googleBtnLoading]}
        onPress={handleGoogle}
        activeOpacity={0.88}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={theme.colors.white} />
        ) : (
          <Text style={styles.googleBtnText}>Continue with Google</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.legal}>By continuing you agree to our cancellation policy.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    paddingHorizontal: 36,
  },
  folio: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginBottom: 12,
  },
  wordmark: {
    fontFamily: theme.fonts.serif,
    fontSize: 40,
    letterSpacing: 6,
    color: theme.colors.deepCharcoal,
  },
  tagline: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginTop: 10,
  },
  orn: { marginVertical: 24 },
  lede: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    marginBottom: 28,
    maxWidth: 280,
  },
  googleBtn: {
    backgroundColor: theme.colors.deepCharcoal,
    paddingVertical: 16,
    alignItems: 'center',
  },
  googleBtnLoading: { opacity: 0.7 },
  googleBtnText: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.white,
  },
  legal: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 16,
  },
});
