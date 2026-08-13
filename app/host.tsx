import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Header, { HEADER_SCROLL_PAD } from '../components/Header';
import FolioHead from '../components/FolioHead';
import Photo from '../components/Photo';
import { HOST_SPACES, HOSTED_EVENINGS, type HostSpace, type HostedEvening } from '../data/host';
import { useReservations } from '../context/ReservationsContext';
import { useLocation } from '../context/LocationContext';
import theme from '../theme';

export default function HostScreen() {
  const { addReservation } = useReservations();
  const { location } = useLocation();
  const [busy, setBusy] = useState<string | null>(null);

  async function requestSpace(space: HostSpace) {
    if (busy) return;
    setBusy(space.id);
    try {
      const d = new Date();
      d.setDate(d.getDate() + 14);
      d.setHours(19, 30, 0, 0);
      await addReservation({
        locationId: location.id,
        partySize: space.id === 'counter' ? 8 : 16,
        reservedAt: d.toISOString(),
        displayDate: `${space.name} · booking requested`,
        room: space.room,
      });
      Alert.alert(
        'Request sent',
        `${space.name} is requested. We’ll confirm by tomorrow afternoon.`,
      );
    } catch (err: unknown) {
      Alert.alert('Could not send', err instanceof Error ? err.message : 'Try again.');
    } finally {
      setBusy(null);
    }
  }

  async function rsvpEvening(ev: HostedEvening) {
    if (busy) return;
    setBusy(ev.id);
    try {
      await addReservation({
        locationId: location.id,
        partySize: 2,
        reservedAt: ev.iso,
        displayDate: `${ev.date} · ${ev.title}`,
        room: 'Main Dining Room',
      });
      Alert.alert('Reservation requested', `${ev.title} — table for two. We’ll confirm by email.`);
    } catch (err: unknown) {
      Alert.alert('Could not book', err instanceof Error ? err.message : 'Try again.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <View style={styles.safe}>
      <Header showBag={false} showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FolioHead
          folio="Private dining"
          title={'Book a private room.'}
          lede="Reserve the Chef’s Counter, The Salon, or a special evening. We’ll confirm your request within a day."
        />

        {HOST_SPACES.map((space) => (
          <View key={space.id} style={styles.space}>
            <Photo source={space.image} style={styles.spaceImg} recyclingKey={space.id} />
            <View style={styles.plate}>
              <View style={styles.spaceHead}>
                <Text style={styles.numeral}>{space.numeral}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.spaceName}>{space.name}</Text>
                  <Text style={styles.spaceMeta}>
                    {space.seats}  ·  from ${space.priceFrom.toLocaleString()}
                  </Text>
                </View>
              </View>
              <Text style={styles.spaceBlurb}>{space.blurb}</Text>
              <Text style={styles.spaceDetail}>{space.detail}</Text>
              <TouchableOpacity
                style={styles.holdBtn}
                onPress={() => requestSpace(space)}
                disabled={busy === space.id}
              >
                <Text style={styles.holdBtnText}>
                  {busy === space.id ? 'Sending…' : 'Request a booking'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.ledgerHead}>
          <Text style={styles.ledgerKicker}>Events</Text>
          <Text style={styles.ledgerTitle}>Special evenings</Text>
          <Text style={styles.ledgerSub}>Each RSVP is a table for two. Cancel up to 48 hours before.</Text>
        </View>

        {HOSTED_EVENINGS.map((ev) => (
          <View key={ev.id} style={styles.evening}>
            <View style={styles.eveningLeft}>
              <Text style={styles.eveningDate}>{ev.date}</Text>
              <Text style={styles.eveningSeats}>{ev.seatsLeft} left</Text>
            </View>
            <View style={styles.eveningBody}>
              <Text style={styles.eveningTitle}>{ev.title}</Text>
              <Text style={styles.eveningNote}>{ev.note}</Text>
              <View style={styles.eveningRow}>
                <Text style={styles.eveningPrice}>${ev.price} / guest</Text>
                <TouchableOpacity
                  onPress={() => rsvpEvening(ev)}
                  disabled={busy === ev.id}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.rsvp}>{busy === ev.id ? 'Sending…' : 'Reserve two  →'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingTop: HEADER_SCROLL_PAD, paddingHorizontal: 24, paddingBottom: 64 },
  space: {
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  spaceImg: { width: '100%', height: 200 },
  plate: { padding: 16 },
  spaceHead: { flexDirection: 'row', alignItems: 'flex-end', gap: 12, marginBottom: 12 },
  numeral: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 28,
    color: theme.colors.primary,
    width: 40,
  },
  spaceName: {
    fontFamily: theme.fonts.serif,
    fontSize: 24,
    color: theme.colors.deepCharcoal,
  },
  spaceMeta: {
    fontFamily: theme.fonts.medium,
    fontSize: 11,
    letterSpacing: 0.6,
    color: theme.colors.textMuted,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  spaceBlurb: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 17,
    lineHeight: 24,
    color: theme.colors.deepCharcoal,
    marginBottom: 8,
  },
  spaceDetail: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: theme.colors.textSecondary,
    marginBottom: 16,
  },
  holdBtn: {
    alignSelf: 'stretch',
    backgroundColor: theme.colors.deepCharcoal,
    paddingVertical: 14,
    alignItems: 'center',
  },
  holdBtnText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.white,
  },
  ledgerHead: {
    marginTop: 12,
    marginBottom: 8,
    paddingTop: 8,
  },
  ledgerKicker: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginBottom: 4,
  },
  ledgerTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 24,
    color: theme.colors.deepCharcoal,
  },
  ledgerSub: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textMuted,
    marginTop: 6,
    marginBottom: 12,
  },
  evening: {
    flexDirection: 'row',
    gap: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  eveningLeft: { width: 64 },
  eveningDate: {
    fontFamily: theme.fonts.serif,
    fontSize: 16,
    color: theme.colors.deepCharcoal,
  },
  eveningSeats: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 0.4,
    color: theme.colors.primary,
    marginTop: 6,
    textTransform: 'uppercase',
  },
  eveningBody: { flex: 1 },
  eveningTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    color: theme.colors.deepCharcoal,
  },
  eveningNote: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  eveningRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 12,
  },
  eveningPrice: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
    color: theme.colors.deepCharcoal,
  },
  rsvp: {
    fontFamily: theme.fonts.medium,
    fontSize: 14,
    color: theme.colors.primary,
  },
});
