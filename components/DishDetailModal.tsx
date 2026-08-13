import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Animated,
  Dimensions,
  PanResponder,
} from 'react-native';
import theme from '../theme';
import type { Dish } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useFavourites } from '../context/FavouritesContext';
import QtyStepper from './QtyStepper';
import PriceLozenge from './PriceLozenge';
import Photo from './Photo';

const { height: SCREEN_H } = Dimensions.get('window');
const SHEET_H = SCREEN_H * 0.86;

interface Props {
  dish: Dish | null;
  visible: boolean;
  onClose: () => void;
}

export default function DishDetailModal({ dish, visible, onClose }: Props) {
  const { addToCart, getQty, setQty } = useCart();
  const { toggle, isFavourite } = useFavourites();
  const translateY = useRef(new Animated.Value(SHEET_H)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          tension: 65,
          friction: 11,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: SHEET_H,
          duration: 280,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, translateY, backdropOpacity]);

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 8,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 120 || g.vy > 1.2) onClose();
        else {
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
            tension: 65,
            friction: 11,
          }).start();
        }
      },
    }),
  ).current;

  if (!dish) return null;
  const qty = getQty(dish.id);
  const fav = isFavourite(dish.id);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.root} pointerEvents={visible ? 'auto' : 'none'}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]}>
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>
        <Animated.View
          style={[styles.sheet, { transform: [{ translateY }] }]}
          {...pan.panHandlers}
        >
          <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
            <View style={styles.hero}>
              <Photo source={dish.image} style={styles.heroImg} recyclingKey={dish.id} priority="high" />
              <View style={styles.handleRow} pointerEvents="none">
                <View style={styles.handle} />
              </View>
              <TouchableOpacity style={styles.close} onPress={onClose}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.heart} onPress={() => toggle(dish.id)}>
                <Text style={styles.closeText}>{fav ? 'Saved' : 'Save'}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.body}>
              <Text style={styles.cat}>{dish.category}</Text>
              <View style={styles.titleRow}>
                <Text style={styles.name}>{dish.name}</Text>
                <PriceLozenge price={dish.price} />
              </View>
              <Text style={styles.desc}>{dish.description}</Text>
              <View style={styles.noteBox}>
                <Text style={styles.noteKicker}>Chef’s note</Text>
                <Text style={styles.notes}>{dish.notes}</Text>
              </View>
              {dish.badge ? (
                <Text style={styles.badge}>
                  {dish.badge === 'signature' ? 'Signature' : dish.badge === 'vegan' ? 'Plant-based' : 'Spicy'}
                </Text>
              ) : null}
            </View>
          </ScrollView>
          <View style={styles.footer}>
            {qty > 0 ? (
              <QtyStepper qty={qty} onChange={(n) => setQty(dish.id, n)} />
            ) : (
              <View />
            )}
            <TouchableOpacity
              style={styles.cta}
              onPress={() => addToCart(dish)}
              activeOpacity={0.88}
            >
              <Text style={styles.ctaText}>{qty > 0 ? 'Add another' : 'Add for pickup'}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.overlay,
  },
  sheet: {
    height: SHEET_H,
    backgroundColor: theme.colors.background,
    overflow: 'hidden',
  },
  handleRow: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 2,
  },
  handle: {
    width: 28,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  hero: {
    height: 300,
    backgroundColor: '#ece8e4',
    overflow: 'hidden',
  },
  heroImg: { width: '100%', height: '100%' },
  close: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: 'rgba(252,249,248,0.94)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(18,18,18,0.16)',
  },
  heart: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(252,249,248,0.94)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(18,18,18,0.16)',
  },
  closeText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    letterSpacing: 0.4,
    color: theme.colors.deepCharcoal,
  },
  body: {
    paddingHorizontal: 24,
    paddingTop: 22,
    gap: 12,
    paddingBottom: 130,
  },
  cat: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 14,
    color: theme.colors.primary,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 12,
  },
  name: {
    flex: 1,
    fontFamily: theme.fonts.serif,
    fontSize: 30,
    lineHeight: 36,
    color: theme.colors.deepCharcoal,
  },
  desc: {
    fontFamily: theme.fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
  },
  noteBox: {
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(18,18,18,0.16)',
    backgroundColor: theme.colors.surface,
    gap: 4,
  },
  noteKicker: {
    fontFamily: theme.fonts.medium,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  notes: {
    fontFamily: theme.fonts.serifItalic,
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.deepCharcoal,
  },
  badge: {
    fontFamily: theme.fonts.medium,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: theme.colors.primary,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 28,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: 'rgba(18,18,18,0.12)',
    gap: 14,
  },
  cta: {
    flex: 1,
    backgroundColor: theme.colors.deepCharcoal,
    paddingVertical: 16,
    alignItems: 'center',
  },
  ctaText: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: theme.colors.white,
  },
});
