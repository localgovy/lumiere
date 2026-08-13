import { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Header, { HEADER_SCROLL_PAD } from '../../../components/Header';
import FolioHead from '../../../components/FolioHead';
import { TIME_SLOTS, ROOMS, type Room } from '../../../data/locations';
import { useLocation } from '../../../context/LocationContext';
import { useReservations } from '../../../context/ReservationsContext';
import LocationSheet from '../../../components/LocationSheet';
import theme from '../../../theme';

function nextDays(count: number) {
  const days: { iso: string; label: string; sub: string; day: string }[] = [];
  const now = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    d.setHours(20, 0, 0, 0);
    days.push({
      iso: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
      sub: d.toLocaleDateString('en-US', { month: 'short' }),
      day: String(d.getDate()),
    });
  }
  return days;
}

function combine(dateIso: string, timeLabel: string): string {
  const [hPart, mer] = timeLabel.split(' ');
  const [hStr, mStr] = hPart.split(':');
  let h = parseInt(hStr, 10);
  const m = parseInt(mStr, 10);
  if (mer === 'PM' && h < 12) h += 12;
  if (mer === 'AM' && h === 12) h = 0;
  return `${dateIso}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
}

export default function ReserveScreen() {
  const insets = useSafeAreaInsets();
  const days = useMemo(() => nextDays(10), []);
  const { location } = useLocation();
  const { addReservation, upcoming } = useReservations();
  const [dateIso, setDateIso] = useState(days[2]?.iso ?? days[0].iso);
  const [time, setTime] = useState('8:00 PM');
  const [party, setParty] = useState(2);
  const [room, setRoom] = useState<Room>('Main Dining Room');
  const [locOpen, setLocOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const selectedDay = days.find((d) => d.iso === dateIso);

  async function confirm() {
    if (saving) return;
    setSaving(true);
    try {
      const reservedAt = combine(dateIso, time);
      const display = `${new Date(reservedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })}, ${time}`;
      await addReservation({
        locationId: location.id,
        partySize: party,
        reservedAt,
        displayDate: display,
        room,
      });
      Alert.alert(
        'Table reserved',
        `${display} · Table for ${party}\n${room}\n${location.name}`,
      );
    } catch (err: unknown) {
      Alert.alert('Reservation error', err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.safe}>
      <Header />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: 140 + insets.bottom }]}>
        <FolioHead
          folio="III  ·  Reserve"
          title={'Reserve a table.'}
          lede="Choose a date, a time, and a room. We’ll confirm your reservation shortly."
        />

        <TouchableOpacity style={styles.loc} onPress={() => setLocOpen(true)} activeOpacity={0.9}>
          <View style={{ flex: 1 }}>
            <Text style={styles.locKicker}>Location</Text>
            <Text style={styles.locName}>{location.name}</Text>
            <Text style={styles.locMeta}>
              {location.address}  ·  {location.hoursShort}
            </Text>
          </View>
          <Text style={styles.change}>Change  →</Text>
        </TouchableOpacity>

        {upcoming ? (
          <View style={styles.next}>
            <Text style={styles.nextLabel}>Your reservation</Text>
            <Text style={styles.nextVal}>
              {upcoming.displayDate}  ·  Table for {upcoming.partySize}
            </Text>
            <Text style={styles.nextMeta}>{upcoming.room}</Text>
          </View>
        ) : null}

        <Text style={styles.section}>Date</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {days.map((d) => {
            const on = d.iso === dateIso;
            return (
              <TouchableOpacity
                key={d.iso}
                style={[styles.day, on && styles.dayOn]}
                onPress={() => setDateIso(d.iso)}
              >
                <Text style={[styles.dayLabel, on && styles.onMuted]}>{d.label}</Text>
                <Text style={[styles.dayNum, on && styles.onText]}>{d.day}</Text>
                <Text style={[styles.daySub, on && styles.onMuted]}>{d.sub}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <Text style={styles.section}>Time</Text>
        <View style={styles.grid}>
          {TIME_SLOTS.map((t) => {
            const on = t === time;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.slot, on && styles.slotOn]}
                onPress={() => setTime(t)}
              >
                <Text style={[styles.slotText, on && styles.slotTextOn]}>{t}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.section}>Party size</Text>
        <View style={styles.party}>
          <TouchableOpacity style={styles.step} onPress={() => setParty(Math.max(1, party - 1))}>
            <Text style={styles.stepText}>−</Text>
          </TouchableOpacity>
          <View style={styles.partyMid}>
            <Text style={styles.partyVal}>{party}</Text>
            <Text style={styles.partyHint}>{party === 1 ? 'guest' : 'guests'}</Text>
          </View>
          <TouchableOpacity style={styles.step} onPress={() => setParty(Math.min(12, party + 1))}>
            <Text style={styles.stepText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.section}>Room</Text>
        <View style={styles.roomCol}>
          {ROOMS.map((r) => {
            const on = r === room;
            return (
              <TouchableOpacity key={r} style={[styles.room, on && styles.roomOn]} onPress={() => setRoom(r)}>
                <Text style={[styles.roomText, on && styles.roomTextOn]}>{r}</Text>
                <Text style={styles.roomHint}>
                  {r === "Chef's Counter" ? 'Eight seats at the chef’s counter' : 'The main dining room'}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryKicker}>Your reservation</Text>
          <Text style={styles.summaryTitle}>
            {selectedDay?.sub} {selectedDay?.day}  ·  {time}
          </Text>
          <Text style={styles.summaryMeta}>
            {party} {party === 1 ? 'guest' : 'guests'}  ·  {room}
          </Text>
          <Text style={styles.summaryMeta}>{location.name}</Text>
        </View>

        <TouchableOpacity style={styles.cta} onPress={confirm} activeOpacity={0.88} disabled={saving}>
          <Text style={styles.ctaText}>{saving ? 'Confirming…' : 'Confirm reservation'}</Text>
        </TouchableOpacity>
      </ScrollView>
      <LocationSheet visible={locOpen} onClose={() => setLocOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { paddingTop: HEADER_SCROLL_PAD, paddingHorizontal: 24 },
  loc: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  locKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  locName: { fontFamily: theme.fonts.serif, fontSize: 20, color: theme.colors.deepCharcoal },
  locMeta: { fontFamily: theme.fonts.body, fontSize: 13, lineHeight: 18, color: theme.colors.textSecondary, marginTop: 4 },
  change: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.deepCharcoal, marginBottom: 2 },
  next: {
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(142,0,27,0.04)',
  },
  nextLabel: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  nextVal: { fontFamily: theme.fonts.serif, fontSize: 18, color: theme.colors.deepCharcoal, marginTop: 4 },
  nextMeta: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  section: {
    fontFamily: theme.fonts.medium,
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    color: theme.colors.textMuted,
    marginTop: 22,
    marginBottom: 12,
  },
  row: { gap: 8, paddingRight: 8 },
  day: {
    width: 72,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
    minHeight: 88,
  },
  dayOn: {
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(142,0,27,0.05)',
  },
  dayLabel: { fontFamily: theme.fonts.medium, fontSize: 10, letterSpacing: 0.8, color: theme.colors.textMuted },
  dayNum: { fontFamily: theme.fonts.serif, fontSize: 24, color: theme.colors.deepCharcoal, marginVertical: 2 },
  daySub: { fontFamily: theme.fonts.body, fontSize: 11, color: theme.colors.textSecondary },
  onText: { color: theme.colors.primary },
  onMuted: { color: theme.colors.primary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    minWidth: 88,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  slotOn: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.deepCharcoal,
  },
  slotText: { fontFamily: theme.fonts.medium, fontSize: 13, color: theme.colors.deepCharcoal },
  slotTextOn: { color: theme.colors.white },
  party: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  step: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.deepCharcoal,
    backgroundColor: theme.colors.surface,
  },
  stepText: { fontFamily: theme.fonts.serif, fontSize: 22, color: theme.colors.deepCharcoal },
  partyMid: { alignItems: 'center', minWidth: 64 },
  partyVal: { fontFamily: theme.fonts.serif, fontSize: 32, color: theme.colors.deepCharcoal },
  partyHint: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textMuted, marginTop: -2 },
  roomCol: { gap: 8 },
  room: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  roomOn: {
    borderColor: theme.colors.primary,
    backgroundColor: 'rgba(142,0,27,0.05)',
  },
  roomText: { fontFamily: theme.fonts.serif, fontSize: 17, color: theme.colors.deepCharcoal },
  roomTextOn: { color: theme.colors.primary },
  roomHint: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 4 },
  summary: {
    marginTop: 28,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.22)',
    backgroundColor: theme.colors.surface,
  },
  summaryKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
    marginBottom: 6,
  },
  summaryTitle: { fontFamily: theme.fonts.serif, fontSize: 20, color: theme.colors.deepCharcoal },
  summaryMeta: { fontFamily: theme.fonts.body, fontSize: 14, lineHeight: 20, color: theme.colors.textSecondary, marginTop: 2 },
  cta: {
    marginTop: 16,
    backgroundColor: theme.colors.deepCharcoal,
    paddingVertical: 18,
    alignItems: 'center',
  },
  ctaText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: theme.colors.white,
  },
});
