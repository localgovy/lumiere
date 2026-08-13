import { Text, StyleSheet } from 'react-native';
import theme from '../theme';

export default function PriceLozenge({
  price,
  light = false,
}: {
  price: number;
  light?: boolean;
}) {
  return <Text style={[styles.text, light && styles.textLight]}>${price.toFixed(0)}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
    color: theme.colors.deepCharcoal,
  },
  textLight: {
    color: theme.colors.white,
  },
});
