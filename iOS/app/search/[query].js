import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS } from '../../constants/theme';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';
import { searchProducts } from '../../data/mockData';

export default function SearchResults() {
  const { query } = useLocalSearchParams();
  const router = useRouter();
  const decodedQuery = decodeURIComponent(query || '');
  const [searchText, setSearchText] = useState(decodedQuery);

  const results = useMemo(() => searchProducts(decodedQuery), [decodedQuery]);

  function handleSearch() {
    if (searchText.trim() && searchText.trim() !== decodedQuery) {
      router.replace(`/search/${encodeURIComponent(searchText.trim())}`);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color={COLORS.foreground} />
        </TouchableOpacity>
        <View style={styles.searchWrapper}>
          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            onSubmit={handleSearch}
            autoFocus={false}
          />
        </View>
      </View>

      {/* Results count */}
      <View style={styles.resultsInfo}>
        <Text style={styles.resultsCount}>
          "{decodedQuery}" uchun {results.length} ta natija
        </Text>
      </View>

      {results.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.grid}
        >
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <View style={{ height: SPACING.xxxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Natija topilmadi</Text>
          <Text style={styles.emptyText}>
            Boshqa kalit so'zlar bilan qidirib ko'ring.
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchWrapper: {
    flex: 1,
  },
  resultsInfo: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.lg,
  },
  resultsCount: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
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
  },
});
