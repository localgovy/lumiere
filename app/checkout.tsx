import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import Header, { HEADER_SCROLL_PAD } from '../components/Header';
import FolioHead from '../components/FolioHead';
import Photo from '../components/Photo';
import QtyStepper from '../components/QtyStepper';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { supabase } from '../lib/supabase';
import theme from '../theme';

const PTS_PER_DOLLAR = 1;
const GRATUITY_RATE = 0.2;
const TAX_RATE = 0.13;
const SCREENSHOT_MODE =
  process.env.EXPO_PUBLIC_SCREENSHOT_MODE === '1' || Platform.OS === 'web';

const VALID_PROMOS: Record<string, number> = {
  LUMIERE10: 0.1,
  SPRING15: 0.15,
  NEWGUEST: 0.1,
};

export default function CheckoutScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { location } = useLocation();
  const { items, totalItems, subtotal, removeFromCart, setQty, clearCart } = useCart();
  const [promoInput, setPromoInput] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState('');
  const [promoError, setPromoError] = useState('');
  const [dietary, setDietary] = useState('');
  const [showNote, setShowNote] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  const discountAmt = subtotal * promoDiscount;
  const afterDiscount = subtotal - discountAmt;
  const gratuity = afterDiscount * GRATUITY_RATE;
  const tax = afterDiscount * TAX_RATE;
  const total = afterDiscount + gratuity + tax;

  function applyPromo() {
    const code = promoInput.trim().toUpperCase();
    if (VALID_PROMOS[code]) {
      setPromoDiscount(VALID_PROMOS[code]);
      setPromoApplied(code);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try LUMIERE10, SPRING15, or NEWGUEST.');
      setPromoDiscount(0);
      setPromoApplied('');
    }
  }

  async function checkout() {
    if (placing) return;
    if (!SCREENSHOT_MODE && !user) {
      Alert.alert('Sign In Required', 'Please sign in to place an order.');
      return;
    }
    setPlacing(true);
    try {
      const code = `LUM-${Math.random().toString(36).toUpperCase().slice(2, 7)}`;
      const ptsEarned = Math.floor(afterDiscount * PTS_PER_DOLLAR);

      if (!SCREENSHOT_MODE && user) {
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert({
            user_id: user.id,
            confirmation_code: code,
            status: 'processing',
            subtotal: Number(subtotal.toFixed(2)),
            discount_amt: Number(discountAmt.toFixed(2)),
            tax: Number(tax.toFixed(2)),
            gratuity: Number(gratuity.toFixed(2)),
            total: Number(total.toFixed(2)),
            promo_code: promoApplied || null,
            dietary_note: dietary || null,
          })
          .select('id')
          .single();
        if (orderError) throw orderError;

        const lineItems = items.map(({ dish, qty }) => ({
          order_id: orderData.id,
          product_id: dish.id,
          name: dish.name,
          brand: dish.category,
          price: Number(dish.price.toFixed(2)),
          qty,
        }));
        const { error: itemsError } = await supabase.from('order_items').insert(lineItems);
        if (itemsError) throw itemsError;

        await supabase.rpc('award_loyalty_pts', {
          p_user_id: user.id,
          p_order_id: orderData.id,
          p_pts: ptsEarned,
        });
      }

      clearCart();
      setConfirmed(code);
    } catch (err: unknown) {
      Alert.alert('Order Error', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setPlacing(false);
    }
  }

  if (confirmed) {
    return (
      <View style={styles.safe}>
        <Header showBag={false} showBack onBack={() => router.replace('/(tabs)/home')} />
        <View style={styles.confirm}>
          <Text style={styles.folio}>Confirmed</Text>
          <Text style={styles.confirmCode}>{confirmed}</Text>
          <Text style={styles.confirmBody}>
            Your pickup order is being prepared. Collect at {location.name}.
          </Text>
          <TouchableOpacity style={styles.cta} onPress={() => router.replace('/(tabs)/home')}>
            <Text style={styles.ctaText}>Return home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (items.length === 0) {
    return (
      <View style={styles.safe}>
        <Header showBag={false} showBack />
        <View style={styles.empty}>
          <Text style={styles.folio}>Pickup</Text>
          <Text style={styles.emptyTitle}>The basket is empty.</Text>
          <Text style={styles.emptyText}>Add a dish to order for pickup.</Text>
          <TouchableOpacity style={styles.ruleBtn} onPress={() => router.replace('/(tabs)/menu')}>
            <Text style={styles.ruleBtnText}>View the menu  →</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      <Header showBag={false} showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FolioHead
          folio="Pickup"
          title={'Ready for pickup.'}
          lede={`${totalItems} ${totalItems === 1 ? 'dish' : 'dishes'} to collect at ${location.name}. Gratuity and HST are added when you confirm.`}
        />

        {items.map(({ dish, qty }) => (
          <View key={dish.id} style={styles.item}>
            <Photo source={dish.image} style={styles.thumb} recyclingKey={dish.id} />
            <View style={styles.itemBody}>
              <View style={styles.itemTop}>
                <Text style={styles.itemName} numberOfLines={2}>
                  {dish.name}
                </Text>
                <TouchableOpacity onPress={() => removeFromCart(dish.id)}>
                  <Text style={styles.remove}>Remove</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.itemNotes} numberOfLines={1}>
                {dish.notes}
              </Text>
              <View style={styles.itemBottom}>
                <QtyStepper qty={qty} onChange={(n) => setQty(dish.id, n)} />
                <Text style={styles.linePrice}>${(dish.price * qty).toFixed(0)}</Text>
              </View>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.noteBtn} onPress={() => setShowNote(!showNote)}>
          <Text style={styles.noteBtnText}>{showNote ? 'Hide note' : 'Dietary note  →'}</Text>
        </TouchableOpacity>
        {showNote && (
          <TextInput
            value={dietary}
            onChangeText={setDietary}
            placeholder="Allergies, preferences…"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.noteInput}
            multiline
          />
        )}

        <View style={styles.promoRow}>
          <TextInput
            value={promoInput}
            onChangeText={setPromoInput}
            placeholder="Promo code"
            placeholderTextColor={theme.colors.textMuted}
            autoCapitalize="characters"
            style={styles.promoInput}
          />
          <TouchableOpacity onPress={applyPromo}>
            <Text style={styles.apply}>Apply</Text>
          </TouchableOpacity>
        </View>
        {promoApplied ? (
          <Text style={styles.promoOk}>{promoApplied} applied</Text>
        ) : promoError ? (
          <Text style={styles.promoErr}>{promoError}</Text>
        ) : null}

        <View style={styles.summary}>
          <Text style={styles.summaryKicker}>The bill</Text>
          <Row label="Subtotal" value={subtotal} />
          {discountAmt > 0 && <Row label="Promo" value={-discountAmt} />}
          <Row label="Service Gratuity (20%)" value={gratuity} />
          <Row label="Taxes" value={tax} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalVal}>${total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.pay}>
          <Text style={styles.payLabel}>Payment</Text>
          <Text style={styles.payVal}>•••• 4242</Text>
        </View>

        <TouchableOpacity style={styles.cta} onPress={checkout} disabled={placing} activeOpacity={0.88}>
          {placing ? (
            <ActivityIndicator color={theme.colors.white} />
          ) : (
            <Text style={styles.ctaText}>Place pickup order</Text>
          )}
        </TouchableOpacity>
        <Text style={styles.fine}>By confirming, you agree to our cancellation policy.</Text>
      </ScrollView>
    </View>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowVal}>
        {value < 0 ? '−' : ''}${Math.abs(value).toFixed(2)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingTop: HEADER_SCROLL_PAD, paddingHorizontal: 24, paddingBottom: 48 },
  item: {
    flexDirection: 'row',
    gap: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  thumb: { width: 80, height: 100 },
  itemBody: { flex: 1, justifyContent: 'space-between' },
  itemTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  itemName: { flex: 1, fontFamily: theme.fonts.serif, fontSize: 18, color: theme.colors.deepCharcoal },
  remove: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textMuted },
  itemNotes: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textMuted },
  itemBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  linePrice: { fontFamily: theme.fonts.serif, fontSize: 16, color: theme.colors.deepCharcoal },
  noteBtn: { marginTop: 16, marginBottom: 8 },
  noteBtnText: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.deepCharcoal },
  noteInput: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.deepCharcoal,
    paddingVertical: 8,
    fontFamily: theme.fonts.body,
    fontSize: 15,
    color: theme.colors.deepCharcoal,
    marginBottom: 12,
    minHeight: 48,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.deepCharcoal,
    marginTop: 8,
  },
  promoInput: { flex: 1, paddingVertical: 10, fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.deepCharcoal },
  apply: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.primary },
  promoOk: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.deepCharcoal, marginTop: 8 },
  promoErr: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.danger, marginTop: 6 },
  summary: {
    marginTop: 24,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  summaryKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  rowLabel: { fontFamily: theme.fonts.body, fontSize: 14, color: theme.colors.textSecondary },
  rowVal: { fontFamily: theme.fonts.body, fontSize: 14, color: theme.colors.deepCharcoal },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.deepCharcoal,
  },
  totalLabel: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  totalVal: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  pay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
  },
  payLabel: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textMuted },
  payVal: { fontFamily: theme.fonts.medium, fontSize: 15, letterSpacing: 2, color: theme.colors.deepCharcoal },
  cta: {
    marginTop: 28,
    backgroundColor: theme.colors.deepCharcoal,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: theme.colors.white,
  },
  ruleBtn: {
    marginTop: 16,
    alignSelf: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.deepCharcoal,
    paddingBottom: 3,
  },
  ruleBtnText: { fontFamily: theme.fonts.medium, fontSize: 14, color: theme.colors.deepCharcoal },
  fine: { fontFamily: theme.fonts.serifItalic, fontSize: 12, color: theme.colors.textMuted, textAlign: 'center', marginTop: 14 },
  folio: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
    color: theme.colors.primary,
    marginBottom: 8,
  },
  empty: { flex: 1, justifyContent: 'center', padding: 32 },
  emptyTitle: { fontFamily: theme.fonts.serif, fontSize: 32, color: theme.colors.deepCharcoal },
  emptyText: { fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.textSecondary, marginTop: 8 },
  confirm: { flex: 1, justifyContent: 'center', padding: 32 },
  confirmCode: { fontFamily: theme.fonts.serif, fontSize: 32, letterSpacing: 2, color: theme.colors.deepCharcoal },
  confirmBody: { fontFamily: theme.fonts.body, fontSize: 15, color: theme.colors.textSecondary, marginTop: 8, marginBottom: 24, maxWidth: 280 },
});
