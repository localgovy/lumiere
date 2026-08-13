import { View, Text, Modal, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LOCATIONS } from '../data/locations';
import { useLocation } from '../context/LocationContext';
import theme from '../theme';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function LocationSheet({ visible, onClose }: Props) {
  const { location, setLocation } = useLocation();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.folio}>Locations</Text>
          <Text style={styles.title}>Choose a restaurant</Text>
          <ScrollView>
            {LOCATIONS.map((loc, i) => {
              const active = loc.id === location.id;
              return (
                <Pressable
                  key={loc.id}
                  style={styles.row}
                  onPress={() => {
                    setLocation(loc);
                    onClose();
                  }}
                >
                  <Text style={styles.num}>{String(i + 1).padStart(2, '0')}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.name, active && styles.nameOn]}>{loc.name}</Text>
                    <Text style={styles.meta}>
                      {loc.address}, {loc.city}
                    </Text>
                    <Text style={styles.hours}>{loc.hoursShort}</Text>
                  </View>
                  {active ? <Text style={styles.here}>Selected</Text> : null}
                </Pressable>
              );
            })}
          </ScrollView>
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
    maxHeight: '70%',
    borderTopWidth: 1,
    borderTopColor: 'rgba(18,18,18,0.16)',
  },
  folio: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
  },
  title: {
    fontFamily: theme.fonts.serif,
    fontSize: 26,
    color: theme.colors.deepCharcoal,
    marginBottom: 16,
    marginTop: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
    gap: 12,
  },
  num: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    width: 28,
    marginTop: 2,
  },
  name: { fontFamily: theme.fonts.serif, fontSize: 18, color: theme.colors.deepCharcoal },
  nameOn: { fontFamily: theme.fonts.serifItalic },
  meta: { fontFamily: theme.fonts.body, fontSize: 13, color: theme.colors.textSecondary, marginTop: 2 },
  hours: { fontFamily: theme.fonts.body, fontSize: 12, color: theme.colors.textMuted, marginTop: 2 },
  here: { fontFamily: theme.fonts.serifItalic, fontSize: 13, color: theme.colors.primary, marginTop: 2 },
});
