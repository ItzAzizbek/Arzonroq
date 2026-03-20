import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeft,
  Heart,
  Bell,
  Map,
  Share2,
  Award,
  Store,
} from 'lucide-react-native';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  FONT_WEIGHT,
  RADIUS,
  SHADOWS,
} from '../../constants/theme';
import SellerRow from '../../components/SellerRow';
import PriceAlertModal from '../../components/PriceAlertModal';
import {
  getProductById,
  getPricesForProduct,
  getCheapestPrice,
  formatPrice,
} from '../../data/mockData';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useAlerts } from '../../contexts/AlertsContext';

const { width } = Dimensions.get('window');

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addAlert, hasAlertForProduct } = useAlerts();
  const [showAlertModal, setShowAlertModal] = useState(false);

  const product = useMemo(() => getProductById(id), [id]);
  const sellers = useMemo(() => getPricesForProduct(id), [id]);
  const cheapestPrice = useMemo(() => getCheapestPrice(id), [id]);
  const favorite = isFavorite(id);
  const hasAlert = hasAlertForProduct(id);

  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Mahsulot topilmadi</Text>
      </SafeAreaView>
    );
  }

  const offlineSellers = sellers.filter(s => s.store?.type === 'offline');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with back button */}
        <View style={styles.headerOverlay}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={22} color={COLORS.foreground} />
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => toggleFavorite(id)}
              style={[styles.actionBtn, favorite && styles.actionBtnActive]}
            >
              <Heart
                size={20}
                color={favorite ? COLORS.primary : COLORS.foreground}
                fill={favorite ? COLORS.primary : 'none'}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        </View>

        {/* Product Info */}
        <View style={styles.infoSection}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Cheapest price banner */}
          <View style={styles.cheapestBanner}>
            <View style={styles.cheapestLeft}>
              <Award size={20} color={COLORS.primary} />
              <View>
                <Text style={styles.cheapestLabel}>Eng arzon narx</Text>
                <Text style={styles.cheapestPrice}>{formatPrice(cheapestPrice)}</Text>
              </View>
            </View>
            <View style={styles.storeCountBadge}>
              <Store size={14} color={COLORS.secondaryText} />
              <Text style={styles.storeCountText}>{sellers.length} ta do'kon</Text>
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actionRow}>
            {offlineSellers.length > 0 && (
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => router.push(`/map/${id}`)}
                activeOpacity={0.8}
              >
                <Map size={18} color={COLORS.white} />
                <Text style={styles.mapButtonText}>Xaritada ko'rish</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.alertButton, hasAlert && styles.alertButtonActive]}
              onPress={() => setShowAlertModal(true)}
              activeOpacity={0.8}
            >
              <Bell size={18} color={hasAlert ? COLORS.white : COLORS.primary} />
              <Text style={[styles.alertButtonText, hasAlert && styles.alertButtonTextActive]}>
                {hasAlert ? 'O\'rnatilgan' : 'Ogohlantirish'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Specs */}
        <View style={styles.specsSection}>
          <Text style={styles.sectionTitle}>Xususiyatlar</Text>
          <View style={styles.specsGrid}>
            {Object.entries(product.specs).map(([key, value]) => (
              <View key={key} style={styles.specItem}>
                <Text style={styles.specLabel}>{key}</Text>
                <Text style={styles.specValue}>{value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Sellers */}
        <View style={styles.sellersSection}>
          <Text style={styles.sectionTitle}>
            Sotuvchilar ({sellers.length})
          </Text>
          <Text style={styles.sellersSubtitle}>
            Eng arzondan qimmotga saralangan
          </Text>
          {sellers.map((seller, index) => (
            <SellerRow
              key={`${seller.storeId}-${index}`}
              seller={seller}
              isCheapest={index === 0}
              onPress={() => {
                if (seller.store?.type === 'offline') {
                  router.push(`/map/${id}`);
                }
              }}
            />
          ))}
        </View>

        <View style={{ height: SPACING.huge }} />
      </ScrollView>

      <PriceAlertModal
        visible={showAlertModal}
        onClose={() => setShowAlertModal(false)}
        productId={id}
        productName={product.name}
        currentCheapest={cheapestPrice}
        onSetAlert={addAlert}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.md,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionBtnActive: {
    backgroundColor: COLORS.primaryLight,
  },
  imageContainer: {
    width: width,
    height: width * 0.7,
    backgroundColor: COLORS.inputBackground,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoSection: {
    paddingHorizontal: SPACING.xxl,
    paddingTop: SPACING.xxl,
    paddingBottom: SPACING.lg,
  },
  brand: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.mutedText,
    fontWeight: FONT_WEIGHT.semibold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
  },
  productName: {
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
  },
  description: {
    fontSize: FONT_SIZE.md,
    color: COLORS.secondaryText,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  cheapestBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primaryUltraLight,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  cheapestLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  cheapestLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  cheapestPrice: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.extrabold,
    color: COLORS.primary,
  },
  storeCountBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.md,
  },
  storeCountText: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  mapButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    ...SHADOWS.orange,
  },
  mapButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  alertButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
  },
  alertButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  alertButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
  alertButtonTextActive: {
    color: COLORS.white,
  },
  specsSection: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
    marginBottom: SPACING.lg,
  },
  specsGrid: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  specLabel: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    fontWeight: FONT_WEIGHT.medium,
  },
  specValue: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.foreground,
    fontWeight: FONT_WEIGHT.semibold,
    textAlign: 'right',
    flex: 1,
    marginLeft: SPACING.lg,
  },
  sellersSection: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxl,
  },
  sellersSubtitle: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.mutedText,
    marginTop: -SPACING.sm,
    marginBottom: SPACING.lg,
  },
});
