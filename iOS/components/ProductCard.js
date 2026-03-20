import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Store, TrendingDown } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOWS } from '../constants/theme';
import { getPriceRange, formatPrice } from '../data/mockData';

const CARD_WIDTH = (Dimensions.get('window').width - SPACING.xxl * 2 - SPACING.md) / 2;

export default function ProductCard({ product, fullWidth = false }) {
  const router = useRouter();
  const priceRange = getPriceRange(product.id);

  return (
    <TouchableOpacity
      style={[styles.card, fullWidth && styles.cardFullWidth]}
      onPress={() => router.push(`/product/${product.id}`)}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        {product.trending && (
          <View style={styles.trendingBadge}>
            <TrendingDown size={10} color={COLORS.white} />
            <Text style={styles.trendingText}>Ommabop</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(priceRange.min)}</Text>
        </View>

        <View style={styles.storeRow}>
          <Store size={12} color={COLORS.secondaryText} />
          <Text style={styles.storeCount}>{priceRange.count} ta do'kon</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    ...SHADOWS.small,
  },
  cardFullWidth: {
    width: '100%',
    flexDirection: 'row',
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: COLORS.inputBackground,
  },
  image: {
    width: '100%',
    height: CARD_WIDTH - 20,
    backgroundColor: COLORS.inputBackground,
  },
  trendingBadge: {
    position: 'absolute',
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  trendingText: {
    fontSize: 9,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.white,
  },
  info: {
    padding: SPACING.md,
  },
  brand: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.mutedText,
    fontWeight: FONT_WEIGHT.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
    lineHeight: 18,
  },
  priceRow: {
    marginBottom: SPACING.xs,
  },
  price: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.primary,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  storeCount: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },
});
