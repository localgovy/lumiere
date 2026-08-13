import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getDish } from '../data/menu';
import theme from '../theme';
import Photo from './Photo';

interface Props {
  onSelect: (id: string) => void;
}

export default function SignatureBento({ onSelect }: Props) {
  const router = useRouter();
  const canard = getDish('canard');
  const veloute = getDish('veloute');
  const cacao = getDish('cacao');
  if (!canard || !veloute || !cacao) return null;

  return (
    <View style={styles.section}>
      <View style={styles.head}>
        <View>
          <Text style={styles.kicker}>Featured</Text>
          <Text style={styles.title}>Signatures</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(tabs)/menu')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.link}>Order for pickup  →</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.featured} onPress={() => onSelect(canard.id)} activeOpacity={0.92}>
        <Photo source={canard.image} style={styles.featuredImg} recyclingKey={canard.id} priority="high" />
        <View style={styles.plate}>
          <View style={styles.plateTop}>
            <Text style={styles.featuredName}>{canard.name}</Text>
            <Text style={styles.price}>${canard.price}</Text>
          </View>
          <Text style={styles.featuredDesc} numberOfLines={2}>
            {canard.description}
          </Text>
          <Text style={styles.notes}>{canard.notes}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.row}>
        {[veloute, cacao].map((d) => (
          <TouchableOpacity key={d.id} style={styles.small} onPress={() => onSelect(d.id)} activeOpacity={0.92}>
            <Photo source={d.image} style={styles.smallImg} recyclingKey={d.id} />
            <View style={styles.smallPlate}>
              <Text style={styles.smallName} numberOfLines={2}>
                {d.name}
              </Text>
              <Text style={styles.smallPrice}>${d.price}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 12,
    paddingHorizontal: 24,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  kicker: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginBottom: 2,
  },
  title: {
    fontFamily: theme.fonts.serif,
    fontSize: 24,
    color: theme.colors.deepCharcoal,
  },
  link: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    color: theme.colors.deepCharcoal,
    paddingBottom: 4,
  },
  featured: {
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
    marginBottom: 10,
  },
  featuredImg: { width: '100%', height: 220 },
  plate: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 6,
  },
  plateTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 12,
  },
  featuredName: {
    flex: 1,
    fontFamily: theme.fonts.serif,
    fontSize: 22,
    lineHeight: 26,
    color: theme.colors.deepCharcoal,
  },
  price: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 16,
    color: theme.colors.deepCharcoal,
  },
  featuredDesc: {
    fontFamily: theme.fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textSecondary,
  },
  notes: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 12,
    color: theme.colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  small: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
  },
  smallImg: { width: '100%', height: 120 },
  smallPlate: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 72,
    justifyContent: 'space-between',
  },
  smallName: {
    fontFamily: theme.fonts.serif,
    fontSize: 16,
    lineHeight: 20,
    color: theme.colors.deepCharcoal,
  },
  smallPrice: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.primary,
    marginTop: 6,
  },
});
