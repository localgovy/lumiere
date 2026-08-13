import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../theme';

interface Props {
  qty: number;
  onChange: (qty: number) => void;
}

export default function QtyStepper({ qty, onChange }: Props) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onChange(qty - 1)}
        activeOpacity={0.8}
        accessibilityLabel="Decrease quantity"
      >
        <Text style={styles.mark}>−</Text>
      </TouchableOpacity>
      <Text style={styles.qty}>{qty}</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => onChange(qty + 1)}
        activeOpacity={0.8}
        accessibilityLabel="Increase quantity"
      >
        <Text style={styles.mark}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  btn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.deepCharcoal,
  },
  mark: {
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    color: theme.colors.deepCharcoal,
    lineHeight: 20,
  },
  qty: {
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    minWidth: 28,
    textAlign: 'center',
    color: theme.colors.deepCharcoal,
  },
});
