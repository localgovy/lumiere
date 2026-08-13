import { Tabs } from 'expo-router';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import theme from '../../theme';

type TabBarProps = {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigation: {
    navigate: (name: string) => void;
    emit: (event: {
      type: 'tabPress';
      target: string;
      canPreventDefault: true;
    }) => { defaultPrevented: boolean };
  };
};

const TAB_META: Record<string, { n: string; label: string }> = {
  home: { n: 'I', label: 'Home' },
  menu: { n: 'II', label: 'Menu' },
  reserve: { n: 'III', label: 'Reserve' },
  profile: { n: 'IV', label: 'Account' },
};

function TypeTabBar({ state, navigation }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.barWrap, { paddingBottom: Math.max(insets.bottom, 14) }]}>
      <View style={styles.double}>
        <View style={styles.rule} />
        <View style={[styles.rule, { marginTop: 2 }]} />
      </View>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const meta = TAB_META[route.name];
          if (!meta) return null;
          const focused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={styles.item}
              accessibilityRole="button"
              accessibilityLabel={meta.label}
              accessibilityState={focused ? { selected: true } : {}}
            >
              <Text style={[styles.num, focused && styles.numOn]}>{meta.n}</Text>
              <Text style={[styles.label, focused && styles.labelActive]}>{meta.label}</Text>
              <View style={[styles.mark, focused && styles.markOn]} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <TypeTabBar {...props} />}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="menu" />
      <Tabs.Screen name="reserve" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.background,
  },
  double: { paddingHorizontal: 20, paddingTop: 8 },
  rule: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.deepCharcoal,
    opacity: 0.22,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    minHeight: 52,
  },
  num: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 11,
    color: theme.colors.textMuted,
    marginBottom: 2,
  },
  numOn: { color: theme.colors.primary },
  label: {
    fontFamily: theme.fonts.serif,
    fontSize: 14,
    color: theme.colors.textMuted,
  },
  labelActive: {
    color: theme.colors.deepCharcoal,
    fontFamily: theme.fonts.serifItalic,
  },
  mark: {
    marginTop: 6,
    width: 7,
    height: 7,
    transform: [{ rotate: '45deg' }],
    backgroundColor: 'transparent',
  },
  markOn: {
    backgroundColor: theme.colors.primary,
  },
});
