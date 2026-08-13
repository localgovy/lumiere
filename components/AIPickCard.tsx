import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Dish } from '../data/menu';
import { useCart } from '../context/CartContext';
import PriceLozenge from './PriceLozenge';
import Photo from './Photo';
import theme from '../theme';

export default function AIPickCard({ dish, onPress }: { dish: Dish; onPress: () => void }) {
  const { addToCart } = useCart();

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Photo source={dish.image} style={styles.img} recyclingKey={dish.id} />
      <View style={styles.body}>
        <Text style={styles.cat}>{dish.category}</Text>
        <Text style={styles.name} numberOfLines={1}>
          {dish.name}
        </Text>
        <Text style={styles.desc} numberOfLines={2}>
          {dish.description}
        </Text>
        <View style={styles.row}>
          <PriceLozenge price={dish.price} />
          <TouchableOpacity onPress={() => addToCart(dish)}>
            <Text style={styles.add}>Add  →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 14,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
  },
  img: { width: 72, height: 92 },
  body: { flex: 1, gap: 4 },
  cat: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 12,
    color: theme.colors.primary,
  },
  name: { fontFamily: theme.fonts.serif, fontSize: 17, color: theme.colors.deepCharcoal },
  desc: { fontFamily: theme.fonts.body, fontSize: 13, lineHeight: 18, color: theme.colors.textSecondary },
  row: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6 },
  add: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.deepCharcoal },
});
