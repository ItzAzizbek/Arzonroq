import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { X, Bell } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOWS } from '../constants/theme';
import { formatPrice } from '../data/mockData';

export default function PriceAlertModal({
  visible,
  onClose,
  productId,
  productName,
  currentCheapest,
  onSetAlert,
}) {
  const [targetPrice, setTargetPrice] = useState('');

  function handleSubmit() {
    const price = parseInt(targetPrice.replace(/\D/g, ''), 10);
    if (!price || price <= 0) {
      Alert.alert('Xatolik', 'Iltimos, maqsadli narxni kiriting.');
      return;
    }
    onSetAlert(productId, productName, price);
    setTargetPrice('');
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.iconCircle}>
                <Bell size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.title}>Narx ogohlantirish</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={22} color={COLORS.secondaryText} />
            </TouchableOpacity>
          </View>

          <Text style={styles.productName}>{productName}</Text>
          <Text style={styles.currentPrice}>
            Hozirgi eng arzon: {formatPrice(currentCheapest || 0)}
          </Text>

          {/* Input */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Maqsadli narx (so'm)</Text>
            <TextInput
              style={styles.input}
              value={targetPrice}
              onChangeText={setTargetPrice}
              placeholder="Masalan: 15000000"
              placeholderTextColor={COLORS.placeholder}
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.hint}>
            Narx siz belgilagan miqdorga tushganda xabar olasiz.
          </Text>

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.8}>
            <Bell size={18} color={COLORS.white} />
            <Text style={styles.submitText}>Ogohlantirishni o'rnatish</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: COLORS.overlay,
  },
  container: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
    padding: SPACING.xxl,
    paddingBottom: SPACING.huge,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productName: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
    marginBottom: SPACING.xs,
  },
  currentPrice: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    marginBottom: SPACING.xl,
  },
  inputSection: {
    marginBottom: SPACING.md,
  },
  inputLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.medium,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
  },
  input: {
    height: 52,
    backgroundColor: COLORS.inputBackground,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    fontSize: FONT_SIZE.lg,
    color: COLORS.foreground,
  },
  hint: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.mutedText,
    marginBottom: SPACING.xl,
    lineHeight: 20,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.lg,
    ...SHADOWS.orange,
  },
  submitText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
  },
});
