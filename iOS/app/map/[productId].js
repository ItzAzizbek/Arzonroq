import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
  Linking,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, Callout } from 'react-native-maps';
import { ArrowLeft, Navigation, Award, MapPin } from 'lucide-react-native';
import {
  COLORS,
  SPACING,
  FONT_SIZE,
  FONT_WEIGHT,
  RADIUS,
  SHADOWS,
} from '../../constants/theme';
import {
  getProductById,
  getOfflineStoresForProduct,
  formatPrice,
} from '../../data/mockData';

const { width, height } = Dimensions.get('window');

// Tashkent center coordinates
const DEFAULT_REGION = {
  latitude: 41.3111,
  longitude: 69.2797,
  latitudeDelta: 0.15,
  longitudeDelta: 0.15,
};

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function MapScreen() {
  const { productId } = useLocalSearchParams();
  const router = useRouter();
  const mapRef = useRef(null);
  const [selectedStore, setSelectedStore] = useState(null);

  // Default user location = Tashkent center as mock
  const userLat = 41.3111;
  const userLon = 69.2797;

  const product = useMemo(() => getProductById(productId), [productId]);
  const offlineStores = useMemo(() => {
    const stores = getOfflineStoresForProduct(productId);
    return stores.map((s) => ({
      ...s,
      distance: getDistanceKm(
        userLat,
        userLon,
        s.store.latitude,
        s.store.longitude
      ),
      // price/distance ratio — lower is better
      priceDistanceRatio: s.price / getDistanceKm(userLat, userLon, s.store.latitude, s.store.longitude),
    }));
  }, [productId]);

  // Sort by price/distance ratio (best value = cheapest + nearest)
  const sortedByRatio = useMemo(() => {
    return [...offlineStores].sort((a, b) => a.priceDistanceRatio - b.priceDistanceRatio);
  }, [offlineStores]);

  const bestStore = sortedByRatio.length > 0 ? sortedByRatio[0] : null;

  useEffect(() => {
    if (bestStore) {
      setSelectedStore(bestStore);
    }
  }, []);

  function openDirections(store) {
    const lat = store.store.latitude;
    const lon = store.store.longitude;
    const label = encodeURIComponent(store.store.name);

    const url = Platform.select({
      ios: `maps://app?daddr=${lat},${lon}&dirflg=d&t=m`,
      android: `google.navigation:q=${lat},${lon}`,
      default: `https://maps.apple.com/?daddr=${lat},${lon}&dirflg=d`,
    });

    Linking.openURL(url).catch(() => {
      Alert.alert('Xatolik', 'Xarita ilovasini ochib bo\'lmadi.');
    });
  }

  if (!product || offlineStores.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={22} color={COLORS.foreground} />
          </TouchableOpacity>
          <Text style={styles.topTitle}>Xarita</Text>
          <View style={{ width: 44 }} />
        </View>
        <View style={styles.emptyState}>
          <MapPin size={48} color={COLORS.primaryLight} />
          <Text style={styles.emptyTitle}>Oflayn do'konlar topilmadi</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Map */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={DEFAULT_REGION}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {offlineStores.map((store) => {
          const isBest = bestStore && store.storeId === bestStore.storeId;
          return (
            <Marker
              key={store.storeId}
              coordinate={{
                latitude: store.store.latitude,
                longitude: store.store.longitude,
              }}
              onPress={() => setSelectedStore(store)}
            >
              {/* Custom marker */}
              <View style={[styles.markerContainer, isBest && styles.markerContainerBest]}>
                <Text style={[styles.markerPrice, isBest && styles.markerPriceBest]}>
                  {formatPrice(store.price)}
                </Text>
                {isBest && (
                  <Award size={10} color={COLORS.white} style={{ marginLeft: 2 }} />
                )}
              </View>
              <View style={[styles.markerArrow, isBest && styles.markerArrowBest]} />
            </Marker>
          );
        })}
      </MapView>

      {/* Top Bar */}
      <SafeAreaView style={styles.topBarAbsolute} edges={['top']}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={22} color={COLORS.foreground} />
          </TouchableOpacity>
          <View style={styles.topTitleContainer}>
            <Text style={styles.topTitle} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.topSubtitle}>
              {offlineStores.length} ta oflayn do'kon
            </Text>
          </View>
          <View style={{ width: 44 }} />
        </View>
      </SafeAreaView>

      {/* Bottom panel */}
      {selectedStore && (
        <View style={styles.bottomPanel}>
          <View style={styles.panelHandle} />
          <View style={styles.panelHeader}>
            <View style={styles.panelNameRow}>
              <Text style={styles.panelName}>{selectedStore.store.name}</Text>
              {bestStore && selectedStore.storeId === bestStore.storeId && (
                <View style={styles.bestBadge}>
                  <Award size={10} color={COLORS.white} />
                  <Text style={styles.bestBadgeText}>Eng yaxshi tanlov</Text>
                </View>
              )}
            </View>
            <Text style={styles.panelAddress}>{selectedStore.store.address}</Text>
          </View>

          <View style={styles.panelStats}>
            <View style={styles.panelStat}>
              <Text style={styles.panelStatLabel}>Narx</Text>
              <Text style={styles.panelStatValue}>{formatPrice(selectedStore.price)}</Text>
            </View>
            <View style={styles.panelStatDivider} />
            <View style={styles.panelStat}>
              <Text style={styles.panelStatLabel}>Masofa</Text>
              <Text style={styles.panelStatValue}>
                {selectedStore.distance.toFixed(1)} km
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.directionsButton}
            onPress={() => openDirections(selectedStore)}
            activeOpacity={0.8}
          >
            <Navigation size={18} color={COLORS.white} />
            <Text style={styles.directionsText}>Yo'nalishni ko'rish</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  map: {
    width: width,
    height: height,
  },
  topBarAbsolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  topBar: {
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
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  topTitleContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    ...SHADOWS.medium,
  },
  topTitle: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
  },
  topSubtitle: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
    marginTop: 1,
  },
  // Custom markers
  markerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  markerContainerBest: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryHover,
  },
  markerPrice: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  markerPriceBest: {
    color: COLORS.white,
  },
  markerArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.white,
    alignSelf: 'center',
  },
  markerArrowBest: {
    borderTopColor: COLORS.primary,
  },
  // Bottom panel
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
    padding: SPACING.xxl,
    paddingBottom: SPACING.huge,
    ...SHADOWS.large,
  },
  panelHandle: {
    width: 40,
    height: 4,
    backgroundColor: COLORS.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: SPACING.lg,
  },
  panelHeader: {
    marginBottom: SPACING.lg,
  },
  panelNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
    flexWrap: 'wrap',
  },
  panelName: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  bestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  bestBadgeText: {
    fontSize: 9,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.white,
  },
  panelAddress: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    lineHeight: 20,
  },
  panelStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  panelStat: {
    flex: 1,
    alignItems: 'center',
  },
  panelStatLabel: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.mutedText,
    fontWeight: FONT_WEIGHT.medium,
    marginBottom: 4,
  },
  panelStatValue: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  panelStatDivider: {
    width: 1,
    height: 36,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },
  directionsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.lg,
    ...SHADOWS.orange,
  },
  directionsText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  emptyTitle: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
});
