import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import { useFavorites } from '../../contexts/FavoritesContext';
import { getProductById } from '../../data/mockData';
import ProductCard from '../../components/ProductCard';

export default function FavoritesScreen() {
  const { favorites } = useFavorites();
  const favoriteProducts = favorites
    .map((id) => getProductById(id))
    .filter(Boolean);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Sevimlilar</Text>
        <Text style={styles.subtitle}>
          {favoriteProducts.length > 0
            ? `${favoriteProducts.length} ta mahsulot`
            : 'Sevimli mahsulotlar yo\'q'}
        </Text>
      </View>

      {favoriteProducts.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.grid}
        >
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <View style={{ height: SPACING.xxxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Heart size={48} color={COLORS.primaryLight} strokeWidth={1.5} />
          </View>
          <Text style={styles.emptyTitle}>Sevimlilar bo'sh</Text>
          <Text style={styles.emptyText}>
            Mahsulotlarni sevimli qilib belgilang va ularni shu yerda ko'ring.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  title: {
    fontSize: FONT_SIZE.xxxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    color: COLORS.secondaryText,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.xxl,
    gap: SPACING.md,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxxl,
    paddingBottom: 100,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primaryUltraLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  emptyTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.secondaryText,
    textAlign: 'center',
    lineHeight: 22,
  },
});
