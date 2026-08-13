import { View, StyleSheet } from 'react-native';

export default function BasketIcon({
  color,
  size = 16,
}: {
  color: string;
  size?: number;
}) {
  const stroke = 1.4;
  const handleH = size * 0.46;
  const inset = size * 0.2;

  return (
    <View style={{ width: size, height: size, justifyContent: 'flex-end' }}>
      <View
        style={[
          styles.handle,
          {
            height: handleH,
            left: inset,
            right: inset,
            borderColor: color,
            borderWidth: stroke,
            borderTopLeftRadius: size,
            borderTopRightRadius: size,
          },
        ]}
      />
      <View
        style={[
          styles.body,
          {
            height: size * 0.58,
            borderColor: color,
            borderWidth: stroke,
            gap: size * 0.12,
            paddingVertical: size * 0.1,
            paddingHorizontal: size * 0.14,
          },
        ]}
      >
        <View style={[styles.rib, { backgroundColor: color }]} />
        <View style={[styles.rib, { backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  handle: {
    position: 'absolute',
    top: 0,
    borderBottomWidth: 0,
  },
  body: {
    justifyContent: 'center',
  },
  rib: {
    height: StyleSheet.hairlineWidth * 2,
    opacity: 0.85,
  },
});
