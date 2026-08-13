import { Image, type ImageProps } from 'expo-image';
import { StyleSheet, type StyleProp, type ImageStyle } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

type Source = ImageSourcePropType | ImageProps['source'];

export default function Photo({
  source,
  style,
  recyclingKey,
  priority = 'normal',
}: {
  source: Source;
  style?: StyleProp<ImageStyle>;
  recyclingKey?: string;
  priority?: ImageProps['priority'];
}) {
  return (
    <Image
      source={source}
      style={[styles.img, style]}
      contentFit="cover"
      contentPosition="center"
      cachePolicy="memory-disk"
      transition={180}
      recyclingKey={recyclingKey}
      priority={priority}
    />
  );
}

const styles = StyleSheet.create({
  img: {
    backgroundColor: '#ece8e4',
  },
});
