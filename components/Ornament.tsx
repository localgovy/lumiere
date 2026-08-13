import { View, StyleSheet, type ViewStyle } from 'react-native';
import theme from '../theme';

export default function Ornament({ style }: { style?: ViewStyle }) {
  return (
    <View style={[styles.row, style]} accessibilityElementsHidden>
      <View style={styles.line} />
      <View style={styles.diamond} />
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.deepCharcoal,
    opacity: 0.28,
  },
  diamond: {
    width: 7,
    height: 7,
    backgroundColor: theme.colors.primary,
    transform: [{ rotate: '45deg' }],
  },
});
