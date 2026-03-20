import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT } from '../../constants/theme';
import ProductCard from '../../components/ProductCard';
import { CATEGORIES, getProductsByCategory } from '../../data/mockData';

export default function CategoryProducts() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const category = CATEGORIES.find((c) => c.id === id);
  const products = useMemo(() => getProductsByCategory(id), [id]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color={COLORS.foreground} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>{category?.name || 'Kategoriya'}</Text>
          <Text style={styles.subtitle}>{products.length} ta mahsulot</Text>
        </View>
      </View>

      {products.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.grid}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <View style={{ height: SPACING.xxxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Mahsulotlar topilmadi</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  subtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    marginTop: 2,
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
  },
  emptyTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
});
