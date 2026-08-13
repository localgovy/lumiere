import { useMemo, useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet } from 'react-native';
import Header, { HEADER_SCROLL_PAD } from '../../../components/Header';
import ConciergeInvite from '../../../components/ConciergeInvite';
import FolioHead from '../../../components/FolioHead';
import CategoryChip from '../../../components/CategoryChip';
import DishCard from '../../../components/DishCard';
import DishDetailModal from '../../../components/DishDetailModal';
import { CATEGORIES, DISHES, searchDishes, type Category, type Dish } from '../../../data/menu';
import theme from '../../../theme';

const FILTERS: Array<Category | 'All'> = ['All', ...CATEGORIES.filter((c) => c !== 'Tasting'), 'Tasting'];

export default function MenuScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [detail, setDetail] = useState<Dish | null>(null);

  const dishes = useMemo(() => {
    const searched = query.trim() ? searchDishes(query) : DISHES;
    if (filter === 'All') return searched;
    return searched.filter((d) => d.category === filter);
  }, [query, filter]);

  const groups = useMemo(() => {
    const grouped = filter === 'All' && !query.trim();
    if (!grouped) {
      return [{ cat: filter === 'All' ? 'Results' : filter, items: dishes }];
    }
    return CATEGORIES.map((cat) => ({
      cat,
      items: dishes.filter((d) => d.category === cat),
    })).filter((g) => g.items.length > 0);
  }, [dishes, filter, query]);

  let running = 0;

  return (
    <View style={styles.safe}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <FolioHead
          folio="II  ·  Menu"
          title="Tonight's menu."
          lede="Order for pickup, or add dishes to enjoy after your reservation. We’ll have your basket ready at the restaurant."
        />
        <View style={styles.invite}>
          <ConciergeInvite />
        </View>

        <View style={styles.search}>
          <Text style={styles.searchLabel}>Search</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="A dish, an ingredient…"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((c) => (
            <CategoryChip
              key={c}
              label={c}
              selected={filter === c}
              onPress={() => setFilter(c)}
            />
          ))}
        </ScrollView>

        <Text style={styles.count}>
          {dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'}
          {filter !== 'All' ? `  ·  ${filter}` : ''}
        </Text>

        {groups.map((g) => (
          <View key={g.cat}>
            {groups.length > 1 ? (
              <View style={styles.catHead}>
                <Text style={styles.catTitle}>{g.cat}</Text>
                <View style={styles.catRule} />
              </View>
            ) : null}
            {g.items.map((dish) => {
              const i = running;
              running += 1;
              return (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  index={i}
                  onPress={() => setDetail(dish)}
                />
              );
            })}
          </View>
        ))}
      </ScrollView>
      <DishDetailModal dish={detail} visible={!!detail} onClose={() => setDetail(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: {
    paddingTop: HEADER_SCROLL_PAD,
    paddingHorizontal: 24,
    paddingBottom: 140,
  },
  invite: { marginBottom: 20 },
  search: {
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
    marginBottom: 8,
  },
  searchLabel: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  input: {
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    color: theme.colors.deepCharcoal,
    paddingVertical: 6,
  },
  chips: {
    gap: 4,
    paddingBottom: 8,
    paddingTop: 8,
  },
  count: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 13,
    color: theme.colors.textMuted,
    marginBottom: 8,
    marginTop: 4,
  },
  catHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
    marginBottom: 4,
  },
  catTitle: {
    fontFamily: theme.fonts.serif,
    fontSize: 18,
    color: theme.colors.deepCharcoal,
  },
  catRule: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.deepCharcoal,
    opacity: 0.2,
  },
});
