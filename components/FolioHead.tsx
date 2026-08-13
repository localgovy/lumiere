import { View, Text, StyleSheet } from 'react-native';
import Ornament from './Ornament';
import theme from '../theme';

interface Props {
  folio: string;
  title: string;
  lede?: string;
}

export default function FolioHead({ folio, title, lede }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.folio}>{folio}</Text>
      <Text style={styles.title}>{title}</Text>
      {lede ? <Text style={styles.lede}>{lede}</Text> : null}
      <Ornament style={styles.orn} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 8 },
  folio: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
    color: theme.colors.primary,
    marginBottom: 6,
  },
  title: {
    fontFamily: theme.fonts.serif,
    fontSize: 36,
    lineHeight: 42,
    letterSpacing: -0.8,
    color: theme.colors.deepCharcoal,
  },
  lede: {
    fontFamily: theme.fonts.body,
    fontSize: 15,
    lineHeight: 23,
    color: theme.colors.textSecondary,
    marginTop: 10,
    maxWidth: 320,
  },
  orn: { marginTop: 18, marginBottom: 6 },
});
