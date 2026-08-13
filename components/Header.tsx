import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import BasketIcon from './BasketIcon';
import theme from '../theme';

export const HEADER_SCROLL_PAD = 108;

interface Props {
  showBag?: boolean;
  showBack?: boolean;
  onBack?: () => void;
}

export default function Header({ showBag = true, showBack = false, onBack }: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { totalItems } = useCart();
  const hasItems = totalItems > 0;
  const ink = hasItems ? theme.colors.white : theme.colors.deepCharcoal;

  return (
    <View style={[styles.wrap, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        <View style={styles.side}>
          {showBack ? (
            <TouchableOpacity
              onPress={onBack ?? (() => router.back())}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={styles.backHit}
            >
              <Text style={styles.back}>Back</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ width: 52 }} />
          )}
        </View>

        <Text style={styles.wordmark} accessibilityRole="header">
          LUMIÈRE
        </Text>

        <View style={[styles.side, styles.sideRight]}>
          {showBag ? (
            <TouchableOpacity
              onPress={() => router.push('/checkout')}
              accessibilityRole="button"
              accessibilityLabel={hasItems ? `Basket, ${totalItems} items` : 'Basket'}
              style={[styles.basketBtn, hasItems && styles.basketBtnOn]}
            >
              <BasketIcon color={ink} size={15} />
              <Text style={[styles.basketLabel, { color: ink }]}>Basket</Text>
              {hasItems ? <Text style={styles.basketCount}>{totalItems}</Text> : null}
            </TouchableOpacity>
          ) : (
            <View style={{ width: 52 }} />
          )}
        </View>
      </View>
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 40,
    backgroundColor: theme.colors.background,
    paddingHorizontal: 14,
  },
  row: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
  },
  side: {
    width: 104,
    justifyContent: 'center',
  },
  sideRight: {
    alignItems: 'flex-end',
  },
  backHit: {
    minHeight: 44,
    justifyContent: 'center',
  },
  back: {
    fontFamily: theme.fonts.medium,
    fontSize: 14,
    color: theme.colors.deepCharcoal,
  },
  wordmark: {
    flex: 1,
    textAlign: 'center',
    fontFamily: theme.fonts.serif,
    fontSize: 15,
    letterSpacing: 3.5,
    color: theme.colors.deepCharcoal,
  },
  basketBtn: {
    minHeight: 36,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: theme.colors.deepCharcoal,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  basketBtnOn: {
    backgroundColor: theme.colors.deepCharcoal,
  },
  basketLabel: {
    fontFamily: theme.fonts.medium,
    fontSize: 11,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  basketCount: {
    fontFamily: theme.fonts.serif,
    fontSize: 14,
    color: theme.colors.white,
  },
  rule: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.deepCharcoal,
    opacity: 0.22,
  },
});
