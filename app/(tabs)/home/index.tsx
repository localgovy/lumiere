import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Header, { HEADER_SCROLL_PAD } from '../../../components/Header';
import ConciergeInvite from '../../../components/ConciergeInvite';
import FolioHead from '../../../components/FolioHead';
import SignatureBento from '../../../components/SignatureBento';
import DishDetailModal from '../../../components/DishDetailModal';
import Ornament from '../../../components/Ornament';
import Photo from '../../../components/Photo';
import { getDish } from '../../../data/menu';
import { HOST_SPACES } from '../../../data/host';
import { useLocation } from '../../../context/LocationContext';
import type { Dish } from '../../../data/menu';
import theme from '../../../theme';

export default function HomeScreen() {
  const router = useRouter();
  const { location } = useLocation();
  const [detail, setDetail] = useState<Dish | null>(null);
  const tasting = getDish('tasting-spring');
  const salon = HOST_SPACES[1];

  function openDish(id: string) {
    const d = getDish(id);
    if (d) setDetail(d);
  }

  return (
    <View style={styles.safe}>
      <Header />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.pad}>
          <FolioHead
            folio="I  ·  Home"
            title={'Welcome to\nLumière.'}
            lede={`${location.name} — ${location.hoursShort}. Dine with us, or order ahead for pickup.`}
          />
          <View style={styles.invite}>
            <ConciergeInvite />
          </View>
        </View>

        <TouchableOpacity
          style={styles.hero}
          activeOpacity={0.94}
          onPress={() => router.push('/(tabs)/menu')}
        >
          <Photo source={tasting?.image} style={styles.heroImg} recyclingKey="tasting" priority="high" />
          <View style={styles.caption}>
            <Text style={styles.captionKicker}>Spring tasting  ·  seven courses  ·  $185</Text>
            <Text style={styles.captionTitle}>L'Éveil du Printemps</Text>
            <Text style={styles.captionLede}>
              Seasonal renewal, plated as a journey. Wine pairing at the table.
            </Text>
            <Text style={styles.captionCta}>Order for pickup  →</Text>
          </View>
        </TouchableOpacity>

        <SignatureBento onSelect={openDish} />

        <View style={styles.pad}>
          <Ornament style={{ marginBottom: 18 }} />
          <TouchableOpacity
            style={styles.service}
            onPress={() => router.push('/(tabs)/reserve')}
            activeOpacity={0.9}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.serviceKicker}>Reservations</Text>
              <Text style={styles.serviceTitle}>{location.name}</Text>
              <Text style={styles.serviceMeta}>
                {location.address}  ·  {location.hoursShort}
              </Text>
            </View>
            <Text style={styles.serviceCta}>Reserve a table  →</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.service}
            onPress={() => router.push('/(tabs)/menu')}
            activeOpacity={0.9}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.serviceKicker}>Pickup</Text>
              <Text style={styles.serviceTitle}>Order ahead</Text>
              <Text style={styles.serviceMeta}>
                Add from the menu — we’ll have it ready at {location.name}.
              </Text>
            </View>
            <Text style={styles.serviceCta}>Order for pickup  →</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.host} onPress={() => router.push('/host')} activeOpacity={0.92}>
          <Photo source={salon.image} style={styles.hostImg} recyclingKey="salon" />
          <View style={styles.caption}>
            <Text style={styles.captionKicker}>Private dining  ·  8 to 24 guests</Text>
            <Text style={styles.captionTitle}>Book a private room.</Text>
            <Text style={styles.captionLede}>
              Chef’s Counter for eight, or The Salon for a private party. Request a date — we confirm within a day.
            </Text>
            <Text style={styles.captionCta}>See rooms & events  →</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <DishDetailModal dish={detail} visible={!!detail} onClose={() => setDetail(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: {
    paddingTop: HEADER_SCROLL_PAD,
    paddingBottom: 140,
  },
  pad: { paddingHorizontal: 24 },
  invite: { marginTop: 8, marginBottom: 28 },
  hero: {
    marginHorizontal: 24,
    marginBottom: 36,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  heroImg: { width: '100%', height: 280 },
  caption: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: theme.colors.surface,
    gap: 6,
  },
  captionKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  captionTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 26,
    lineHeight: 30,
    color: theme.colors.deepCharcoal,
  },
  captionLede: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.textSecondary,
  },
  captionCta: {
    fontFamily: theme.fonts.medium,
    fontSize: 14,
    color: theme.colors.deepCharcoal,
    marginTop: 6,
  },
  service: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    padding: 16,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  serviceKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  serviceTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 20,
    color: theme.colors.deepCharcoal,
  },
  serviceMeta: {
    fontFamily: theme.fonts.body,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  serviceCta: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.deepCharcoal,
    marginBottom: 2,
  },
  host: {
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  hostImg: { width: '100%', height: 200 },
});
