import { View, Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function CartToast({ name }: { name: string }) {
  return (
    <View style={styles.toast} pointerEvents="none">
      <View style={styles.inner}>
        <Text style={styles.text} numberOfLines={1}>
          <Text style={styles.bold}>{name}</Text>
          {'  ·  added for pickup'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 110,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  inner: {
    backgroundColor: theme.colors.deepCharcoal,
    paddingHorizontal: 18,
    paddingVertical: 12,
    maxWidth: 320,
  },
  text: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    color: theme.colors.white,
  },
  bold: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
  },
});
