import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Watch,
  Speaker,
} from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOWS } from '../constants/theme';

const ICON_MAP = {
  smartphone: Smartphone,
  laptop: Laptop,
  tablet: Tablet,
  headphones: Headphones,
  watch: Watch,
  speaker: Speaker,
};

export default function CategoryCard({ category, size = 'normal' }) {
  const router = useRouter();
  const IconComponent = ICON_MAP[category.icon] || Smartphone;
  const isSmall = size === 'small';

  return (
    <TouchableOpacity
      style={[styles.card, isSmall && styles.cardSmall]}
      onPress={() => router.push(`/category/${category.id}`)}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: category.color + '15' },
          isSmall && styles.iconContainerSmall,
        ]}
      >
        <IconComponent
          size={isSmall ? 22 : 28}
          color={category.color}
          strokeWidth={1.8}
        />
      </View>
      <Text style={[styles.name, isSmall && styles.nameSmall]} numberOfLines={1}>
        {category.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
    minWidth: 100,
  },
  cardSmall: {
    padding: SPACING.md,
    minWidth: 80,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  iconContainerSmall: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: SPACING.xs,
  },
  name: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.foreground,
    textAlign: 'center',
  },
  nameSmall: {
    fontSize: FONT_SIZE.xs,
  },
});
