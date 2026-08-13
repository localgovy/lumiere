import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAIAssistant } from '../context/AIAssistantContext';
import theme from '../theme';

export default function ConciergeInvite() {
  const { open } = useAIAssistant();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={open}
      activeOpacity={0.9}
      accessibilityRole="button"
      accessibilityLabel="Get menu suggestions"
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.kicker}>Need a suggestion?</Text>
        <Text style={styles.title}>Unsure what to order?</Text>
        <Text style={styles.lede}>
          Four short questions, then we’ll recommend dishes from the menu.
        </Text>
      </View>
      <Text style={styles.cta}>Start  →</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  kicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  title: {
    fontFamily: theme.fonts.serif,
    fontSize: 20,
    color: theme.colors.deepCharcoal,
  },
  lede: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  cta: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.deepCharcoal,
    marginBottom: 2,
  },
});
