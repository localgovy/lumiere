import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Dish } from '../data/menu';
import { useCart } from '../context/CartContext';
import theme from '../theme';
import Photo from './Photo';

interface Props {
  dish: Dish;
  index: number;
  onPress: () => void;
}

export default function DishCard({ dish, index, onPress }: Props) {
  const { addToCart, getQty } = useCart();
  const qty = getQty(dish.id);
  const n = String(index + 1).padStart(2, '0');

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.85}>
      <Text style={styles.num}>{n}</Text>
      <Photo source={dish.image} style={styles.thumb} recyclingKey={dish.id} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={2}>
            {dish.name}
          </Text>
          <Text style={styles.price}>{dish.price}</Text>
        </View>
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description}
        </Text>
        <Text style={styles.notes} numberOfLines={1}>
          {dish.notes}
        </Text>
        <View style={styles.meta}>
          {dish.badge === 'hot' ? <Text style={styles.mark}>spicy</Text> : null}
          {dish.badge === 'vegan' ? <Text style={styles.mark}>plant-based</Text> : null}
          {dish.badge === 'signature' ? <Text style={styles.mark}>signature</Text> : null}
          <TouchableOpacity
            onPress={() => addToCart(dish)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.addHit}
          >
            <Text style={styles.add}>{qty > 0 ? `In basket ×${qty}` : 'Add for pickup'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
  },
  num: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    width: 26,
    marginTop: 4,
  },
  thumb: {
    width: 84,
    height: 104,
    backgroundColor: theme.colors.surfaceLight,
  },
  body: { flex: 1, minWidth: 0, paddingTop: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  name: {
    flex: 1,
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    lineHeight: 24,
    color: theme.colors.deepCharcoal,
  },
  price: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 16,
    color: theme.colors.deepCharcoal,
    marginTop: 2,
  },
  desc: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textSecondary,
    marginTop: 6,
  },
  notes: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
    flexWrap: 'wrap',
  },
  mark: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  addHit: { marginLeft: 'auto' },
  add: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.deepCharcoal,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.deepCharcoal,
    paddingBottom: 1,
  },
});
