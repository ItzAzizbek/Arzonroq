import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Bell, Trash2, ArrowRight, TrendingDown, TrendingUp } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOWS } from '../../constants/theme';
import { useAlerts } from '../../contexts/AlertsContext';
import { formatPrice } from '../../data/mockData';

export default function AlertsScreen() {
  const { alerts, removeAlert } = useAlerts();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Ogohlantirishlar</Text>
        <Text style={styles.subtitle}>
          {alerts.length > 0
            ? `${alerts.length} ta faol ogohlantirish`
            : 'Ogohlantirishlar yo\'q'}
        </Text>
      </View>

      {alerts.length > 0 ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {alerts.map((alert) => {
            const isTriggered = alert.currentPrice <= alert.targetPrice;
            return (
              <TouchableOpacity
                key={alert.id}
                style={[styles.alertCard, isTriggered && styles.alertCardTriggered]}
                onPress={() => router.push(`/product/${alert.productId}`)}
                activeOpacity={0.7}
              >
                <View style={styles.alertLeft}>
                  <View style={styles.alertNameRow}>
                    <Text style={styles.alertName} numberOfLines={1}>
                      {alert.productName}
                    </Text>
                    {isTriggered ? (
                      <View style={styles.triggeredBadge}>
                        <TrendingDown size={10} color={COLORS.white} />
                        <Text style={styles.triggeredText}>Narx tushdi!</Text>
                      </View>
                    ) : (
                      <View style={styles.waitingBadge}>
                        <TrendingUp size={10} color={COLORS.warning} />
                        <Text style={styles.waitingText}>Kutilmoqda</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.priceInfo}>
                    Maqsad: {formatPrice(alert.targetPrice)}
                  </Text>
                  <Text style={styles.priceInfo}>
                    Hozirgi: {formatPrice(alert.currentPrice)}
                  </Text>
                </View>
                <View style={styles.alertRight}>
                  <TouchableOpacity
                    onPress={() => removeAlert(alert.id)}
                    style={styles.deleteBtn}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Trash2 size={18} color={COLORS.error} />
                  </TouchableOpacity>
                  <ArrowRight size={16} color={COLORS.secondaryText} />
                </View>
              </TouchableOpacity>
            );
          })}
          <View style={{ height: SPACING.xxxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Bell size={48} color={COLORS.primaryLight} strokeWidth={1.5} />
          </View>
          <Text style={styles.emptyTitle}>Ogohlantirishlar yo'q</Text>
          <Text style={styles.emptyText}>
            Mahsulot sahifasida narx ogohlantirish o'rnating va narx tushganda xabar oling.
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
  list: {
    paddingHorizontal: SPACING.xxl,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.small,
  },
  alertCardTriggered: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.successLight,
  },
  alertLeft: {
    flex: 1,
    marginRight: SPACING.md,
  },
  alertNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
    flexWrap: 'wrap',
  },
  alertName: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
    flexShrink: 1,
  },
  triggeredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.success,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  triggeredText: {
    fontSize: 9,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.white,
  },
  waitingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.warningLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
  },
  waitingText: {
    fontSize: 9,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.warning,
  },
  priceInfo: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.secondaryText,
    marginTop: 2,
  },
  alertRight: {
    alignItems: 'center',
    gap: SPACING.md,
  },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.errorLight,
    justifyContent: 'center',
    alignItems: 'center',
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
