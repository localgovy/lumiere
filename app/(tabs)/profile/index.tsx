import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import Header, { HEADER_SCROLL_PAD } from '../../../components/Header';
import FolioHead from '../../../components/FolioHead';
import Photo from '../../../components/Photo';
import HoursSheet from '../../../components/HoursSheet';
import LocationSheet from '../../../components/LocationSheet';
import { useAuth } from '../../../context/AuthContext';
import { useReservations } from '../../../context/ReservationsContext';
import { useFavourites } from '../../../context/FavouritesContext';
import { useLocation } from '../../../context/LocationContext';
import { DEMO_GUEST, DEMO_ORDERS } from '../../../data/demo';
import { getDish } from '../../../data/menu';
import theme from '../../../theme';

const SCREENSHOT_MODE =
  process.env.EXPO_PUBLIC_SCREENSHOT_MODE === '1' || Platform.OS === 'web';

function loyaltyCopy(pts: number) {
  if (pts >= 15000) return { tier: 'Diamond Gastronome', next: 'Maison', toNext: 0, progress: 1 };
  if (pts >= 8000) {
    return { tier: 'Platinum Gastronome', next: 'Diamond', toNext: 15000 - pts, progress: (pts - 8000) / 7000 };
  }
  if (pts >= 2500) {
    return { tier: 'Gastronome', next: 'Platinum', toNext: 8000 - pts, progress: (pts - 2500) / 5500 };
  }
  return { tier: 'Member', next: 'Gastronome', toNext: 2500 - pts, progress: pts / 2500 };
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const { upcoming } = useReservations();
  const { favourites } = useFavourites();
  const { location } = useLocation();
  const [hoursOpen, setHoursOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  const name = SCREENSHOT_MODE
    ? DEMO_GUEST.displayName
    : user?.user_metadata?.full_name ?? user?.email?.split('@')[0] ?? 'Guest';
  const pts = SCREENSHOT_MODE ? DEMO_GUEST.loyaltyPts : 0;
  const loyalty = SCREENSHOT_MODE
    ? {
        tier: DEMO_GUEST.tier,
        next: DEMO_GUEST.nextTier,
        toNext: DEMO_GUEST.ptsToNext,
        progress: DEMO_GUEST.tierProgress,
      }
    : loyaltyCopy(pts);
  const memberSince = SCREENSHOT_MODE ? DEMO_GUEST.memberSince : '2026';
  const saved = [...favourites].map((id) => getDish(id)).filter(Boolean);

  const rows: { label: string; hint: string; onPress: () => void; danger?: boolean }[] = [
    { label: 'Personal information', hint: name, onPress: () => Alert.alert('Personal Information', name) },
    { label: 'Payment', hint: 'Visa  ·  •••• 4242', onPress: () => Alert.alert('Payment', 'Cash · Debit · Credit on file (•••• 4242)') },
    {
      label: 'Dining history',
      hint: SCREENSHOT_MODE ? `${DEMO_ORDERS.length} completed` : 'Orders appear here',
      onPress: () =>
        Alert.alert(
          'Dining History',
          SCREENSHOT_MODE
            ? DEMO_ORDERS.map((o) => `${o.confirmation_code} · $${o.total.toFixed(2)}`).join('\n')
            : 'Your completed orders will appear here.',
        ),
    },
    { label: 'Dietary notes', hint: 'Saved with the next order', onPress: () => Alert.alert('Dietary', 'Saved with your next order note.') },
    { label: 'Notifications', hint: 'Order and reservation alerts on', onPress: () => Alert.alert('Notifications', 'Order and reservation alerts are on.') },
    { label: 'Location', hint: location.name, onPress: () => setLocOpen(true) },
    { label: 'Contact & hours', hint: location.phone, onPress: () => setHoursOpen(true) },
    { label: 'Website', hint: 'lumiere.dining', onPress: () => Linking.openURL('https://www.lumiere.dining') },
    {
      label: 'Sign out',
      hint: '',
      danger: true,
      onPress: () => {
        if (SCREENSHOT_MODE) {
          Alert.alert('Demo', 'Sign out is disabled in the web demo.');
          return;
        }
        signOut();
      },
    },
  ];

  return (
    <View style={styles.safe}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FolioHead folio="IV  ·  Account" title={name} lede={`Member since ${memberSince}. Your reservations, pickup orders, and membership live here.`} />

        <View style={styles.identity}>
          <View style={styles.avatarFallback}>
            <Text style={styles.initial}>{name.slice(0, 1).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.memberNo}>Member  ·  {memberSince}</Text>
            <Text style={styles.idName}>{name}</Text>
            <Text style={styles.idMeta}>{location.name}</Text>
          </View>
        </View>

        <View style={styles.loyalty}>
          <View style={styles.loyaltyTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.tier}>{loyalty.tier}</Text>
              <Text style={styles.pts}>{pts.toLocaleString()}</Text>
              <Text style={styles.ptsMark}>loyalty points</Text>
            </View>
            <Text style={styles.progressPct}>{Math.round(loyalty.progress * 100)}%</Text>
          </View>
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${Math.min(100, loyalty.progress * 100)}%` }]} />
          </View>
          <Text style={styles.toNext}>
            {loyalty.toNext > 0
              ? `${loyalty.toNext.toLocaleString()} points to ${loyalty.next}`
              : 'Highest membership tier'}
          </Text>
        </View>

        {upcoming ? (
          <View style={styles.card}>
            <Text style={styles.cardKicker}>Upcoming reservation</Text>
            <Text style={styles.cardTitle}>{upcoming.displayDate}</Text>
            <Text style={styles.cardMeta}>
              {upcoming.partySize} {upcoming.partySize === 1 ? 'guest' : 'guests'}  ·  {upcoming.room}
            </Text>
            <TouchableOpacity style={styles.ghost} onPress={() => router.push('/(tabs)/reserve')}>
              <Text style={styles.ghostText}>View reservation  →</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <TouchableOpacity style={styles.promo} onPress={() => router.push('/(tabs)/menu')}>
          <Photo source={require('../../../assets/dishes/autumn-dessert.jpg')} style={styles.promoImg} recyclingKey="autumn" />
          <View style={styles.promoBody}>
            <Text style={styles.promoKicker}>Platinum preview</Text>
            <Text style={styles.promoTitle}>Autumn tasting</Text>
            <Text style={styles.promoSub}>Game, squash, and dark chocolate — seven courses.</Text>
            <Text style={styles.promoCta}>Order for pickup  →</Text>
          </View>
        </TouchableOpacity>

        {saved.length > 0 ? (
          <View style={styles.favBox}>
            <Text style={styles.favHead}>
              {saved.length} saved {saved.length === 1 ? 'dish' : 'dishes'}
            </Text>
            <Text style={styles.favNote}>{saved.map((d) => d?.name).join('  ·  ')}</Text>
          </View>
        ) : null}

        <Text style={styles.settingsHead}>Account settings</Text>
        {rows.map((r, i) => (
          <TouchableOpacity key={r.label} style={styles.row} onPress={r.onPress}>
            <Text style={styles.rowNum}>{String(i + 1).padStart(2, '0')}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.rowLabel, r.danger && styles.signOut]}>{r.label}</Text>
              {r.hint ? <Text style={styles.rowHint}>{r.hint}</Text> : null}
            </View>
            <Text style={styles.rowGo}>{r.danger ? '' : '→'}</Text>
          </TouchableOpacity>
        ))}
        <Text style={styles.locFoot}>{location.address}, {location.city}</Text>
      </ScrollView>
      <HoursSheet visible={hoursOpen} onClose={() => setHoursOpen(false)} />
      <LocationSheet visible={locOpen} onClose={() => setLocOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingTop: HEADER_SCROLL_PAD, paddingHorizontal: 24, paddingBottom: 140 },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  avatarFallback: {
    width: 72,
    height: 88,
    backgroundColor: theme.colors.deepCharcoal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: { fontFamily: theme.fonts.serifItalic, fontSize: 36, color: theme.colors.white },
  memberNo: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.primary, marginBottom: 2 },
  idName: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  idMeta: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 4 },
  loyalty: {
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
    marginBottom: 16,
  },
  loyaltyTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tier: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  pts: { fontFamily: theme.fonts.serif, fontSize: 32, color: theme.colors.deepCharcoal, marginTop: 4 },
  ptsMark: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.textMuted, marginTop: 2 },
  progressPct: { fontFamily: theme.fonts.serifItalic, fontSize: 16, color: theme.colors.primary, marginTop: 4 },
  barTrack: {
    height: 4,
    backgroundColor: theme.colors.surfaceLight,
    marginTop: 16,
  },
  barFill: { height: 4, backgroundColor: theme.colors.primary },
  toNext: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 10 },
  card: {
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(142,0,27,0.04)',
    gap: 4,
  },
  cardKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  cardTitle: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  cardMeta: { fontFamily: theme.fonts.body, fontSize: 14, color: theme.colors.textSecondary },
  ghost: { marginTop: 10, alignSelf: 'flex-start' },
  ghostText: { fontFamily: theme.fonts.medium, fontSize: 14, color: theme.colors.deepCharcoal },
  promo: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  promoImg: { width: '100%', height: 140 },
  promoBody: { padding: 16, gap: 4 },
  promoKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  promoTitle: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  promoSub: { fontFamily: theme.fonts.body, fontSize: 14, lineHeight: 20, color: theme.colors.textSecondary },
  promoCta: { fontFamily: theme.fonts.medium, fontSize: 14, color: theme.colors.deepCharcoal, marginTop: 8 },
  favBox: {
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  favHead: { fontFamily: theme.fonts.serif, fontSize: 16, color: theme.colors.deepCharcoal },
  favNote: { fontFamily: theme.fonts.body, fontSize: 13, lineHeight: 20, color: theme.colors.textSecondary, marginTop: 6 },
  settingsHead: {
    fontFamily: theme.fonts.serif,
    fontSize: 20,
    color: theme.colors.deepCharcoal,
    marginBottom: 8,
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
    minHeight: 56,
  },
  rowNum: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.primary, width: 26 },
  rowLabel: { fontFamily: theme.fonts.serif, fontSize: 16, color: theme.colors.deepCharcoal },
  rowHint: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textMuted, marginTop: 2 },
  rowGo: { fontFamily: theme.fonts.serif, fontSize: 16, color: theme.colors.textMuted },
  signOut: { color: theme.colors.primary },
  locFoot: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.textMuted, marginTop: 24 },
});
