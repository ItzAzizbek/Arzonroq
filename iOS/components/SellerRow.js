import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Globe, MapPin, ArrowRight, Award } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS } from '../constants/theme';
import { formatPrice } from '../data/mockData';

export default function SellerRow({ seller, isCheapest = false, distance = null, onPress }) {
  const isOnline = seller.store?.type === 'online';

  return (
    <TouchableOpacity
      style={[styles.container, isCheapest && styles.containerCheapest]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.left}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, isCheapest && styles.nameCheapest]} numberOfLines={1}>
            {seller.store?.name}
          </Text>
          {isCheapest && (
            <View style={styles.cheapestBadge}>
              <Award size={10} color={COLORS.white} />
              <Text style={styles.cheapestText}>Eng arzon</Text>
            </View>
          )}
        </View>

        <View style={styles.metaRow}>
          {/* Online/offline badge */}
          <View
            style={[
              styles.typeBadge,
              { backgroundColor: isOnline ? COLORS.onlineLight : COLORS.offlineLight },
            ]}
          >
            {isOnline ? (
              <Globe size={11} color={COLORS.online} />
            ) : (
              <MapPin size={11} color={COLORS.offline} />
            )}
            <Text
              style={[styles.typeText, { color: isOnline ? COLORS.online : COLORS.offline }]}
            >
              {isOnline ? 'Onlayn' : 'Oflayn'}
            </Text>
          </View>

          {/* Distance for offline */}
          {!isOnline && distance != null && (
            <Text style={styles.distance}>{distance} km</Text>
          )}

          {/* Address */}
          {!isOnline && seller.store?.address && (
            <Text style={styles.address} numberOfLines={1}>
              {seller.store.address}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.right}>
        <Text style={[styles.price, isCheapest && styles.priceCheapest]}>
          {formatPrice(seller.price)}
        </Text>
        <ArrowRight size={16} color={COLORS.secondaryText} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm,
  },
  containerCheapest: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
    backgroundColor: COLORS.primaryUltraLight,
  },
  left: {
    flex: 1,
    marginRight: SPACING.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  name: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
    flexShrink: 1,
  },
  nameCheapest: {
    color: COLORS.primary,
  },
  cheapestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  cheapestText: {
    fontSize: 9,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.white,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.sm,
  },
  typeText: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.medium,
  },
  distance: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.secondaryText,
  },
  address: {
    fontSize: FONT_SIZE.xs,
    color: COLORS.mutedText,
    flexShrink: 1,
  },
  right: {
    alignItems: 'flex-end',
    gap: SPACING.xs,
  },
  price: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  priceCheapest: {
    color: COLORS.primary,
  },
});
