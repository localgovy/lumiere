import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../theme';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export default function CategoryChip({ label, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingRight: 16,
    paddingVertical: 12,
    borderBottomWidth: 1.5,
    borderBottomColor: 'transparent',
  },
  chipSelected: {
    borderBottomColor: theme.colors.deepCharcoal,
  },
  label: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: theme.colors.textMuted,
  },
  labelSelected: {
    color: theme.colors.deepCharcoal,
  },
});
