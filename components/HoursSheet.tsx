import { View, Text, Modal, Pressable, StyleSheet, Linking } from 'react-native';
import { useLocation } from '../context/LocationContext';
import theme from '../theme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function HoursSheet({ visible, onClose }: Props) {
  const { location } = useLocation();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.title}>{location.name}</Text>
          <Text style={styles.addr}>
            {location.address}, {location.city} {location.province}
          </Text>
          <View style={styles.hours}>
            {location.hoursLines.map((h) => (
              <View key={h.days} style={styles.hourRow}>
                <Text style={styles.days}>{h.days}</Text>
                <Text style={styles.time}>{h.hours}</Text>
              </View>
            ))}
          </View>
          <Pressable
            style={styles.action}
            onPress={() => Linking.openURL(`tel:${location.phone.replace(/[^\d+]/g, '')}`)}
          >
            <Text style={styles.actionText}>{location.phone}</Text>
          </Pressable>
          <Pressable
            style={styles.action}
            onPress={() =>
              Linking.openURL(
                `https://maps.apple.com/?q=${encodeURIComponent(location.mapsQuery)}`,
              )
            }
          >
            <Text style={styles.actionText}>Directions  →</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderTopColor: 'rgba(18,18,18,0.16)',
  },
  title: { fontFamily: theme.fonts.serif, fontSize: 26, color: theme.colors.deepCharcoal },
  addr: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 4, marginBottom: 20 },
  hours: { gap: 8, marginBottom: 20 },
  hourRow: { flexDirection: 'row', justifyContent: 'space-between' },
  days: { fontFamily: theme.fonts.body, fontSize: 14, color: theme.colors.text },
  time: { fontFamily: theme.fonts.serif, fontSize: 14, color: theme.colors.deepCharcoal },
  action: {
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.divider,
  },
  actionText: { fontFamily: theme.fonts.medium, fontSize: 15, color: theme.colors.deepCharcoal },
});
