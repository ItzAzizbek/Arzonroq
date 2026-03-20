import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, User, Phone, Chrome, Apple } from 'lucide-react-native';
import { COLORS, SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOWS } from '../../constants/theme';
import { useAuth } from '../../contexts/AuthContext';

export default function Signup() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const router = useRouter();
  const { signInWithPhone, signInWithGoogle, signInWithApple } = useAuth();

  function formatPhoneNumber(input) {
    let digits = input.replace(/\D/g, '');
    if (digits.startsWith('998') && digits.length > 3) {
      digits = digits.substring(3);
    } else if (digits === '998') {
      digits = '';
    }
    if (digits.length === 0) return '+998 ';
    let formatted = '+998';
    if (digits.length > 0) formatted += ' (' + digits.substring(0, 2);
    if (digits.length >= 2) formatted += ') ' + digits.substring(2, 5);
    if (digits.length >= 5) formatted += '-' + digits.substring(5, 7);
    if (digits.length >= 7) formatted += '-' + digits.substring(7, 9);
    return formatted;
  }

  function handlePhoneChange(text) {
    setPhone(formatPhoneNumber(text));
  }

  async function handleSignup() {
    if (!name.trim()) {
      Alert.alert('Xatolik', 'Iltimos, ismingizni kiriting.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 12) {
      Alert.alert('Xatolik', 'Iltimos, to\'liq telefon raqamingizni kiriting.');
      return;
    }
    await signInWithPhone(name, phone);
    router.replace('/(tabs)');
  }

  async function handleGoogleSignup() {
    await signInWithGoogle();
    router.replace('/(tabs)');
  }

  async function handleAppleSignup() {
    await signInWithApple();
    router.replace('/(tabs)');
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <ArrowLeft size={24} color={COLORS.foreground} />
            </TouchableOpacity>
          </View>

          {/* Title */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Ro'yxatdan o'tish</Text>
            <Text style={styles.subtitle}>
              Hisobingizni yarating va eng arzon narxlarni toping
            </Text>
          </View>

          {/* Name Input */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Ismingiz</Text>
            <View style={styles.inputWrapper}>
              <User size={20} color={COLORS.secondaryText} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Ismingizni kiriting"
                placeholderTextColor={COLORS.placeholder}
              />
            </View>
          </View>

          {/* Phone Input */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Telefon raqami</Text>
            <View style={styles.inputWrapper}>
              <Phone size={20} color={COLORS.secondaryText} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={handlePhoneChange}
                placeholder="+998 (__) ___-__-__"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSignup}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Ro'yxatdan o'tish</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>yoki</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={handleGoogleSignup}
            activeOpacity={0.8}
          >
            <Chrome size={22} color="#DB4437" />
            <Text style={styles.socialButtonText}>Google orqali</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.socialButton, styles.appleButton]}
            onPress={handleAppleSignup}
            activeOpacity={0.8}
          >
            <Apple size={22} color={COLORS.white} />
            <Text style={[styles.socialButtonText, styles.appleButtonText]}>
              Apple orqali
            </Text>
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Hisobingiz bormi? </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text style={styles.footerLink}>Kirish</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.huge,
  },
  header: {
    paddingTop: SPACING.md,
    marginBottom: SPACING.xl,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleSection: {
    marginBottom: SPACING.xxxl,
  },
  title: {
    fontSize: FONT_SIZE.hero,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.md,
    color: COLORS.secondaryText,
    lineHeight: 22,
  },
  inputSection: {
    marginBottom: SPACING.xl,
  },
  inputLabel: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.inputBackground,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
  },
  inputIcon: {
    marginRight: SPACING.md,
  },
  input: {
    flex: 1,
    height: 56,
    fontSize: FONT_SIZE.lg,
    color: COLORS.foreground,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    marginBottom: SPACING.xxl,
    ...SHADOWS.orange,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.semibold,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    marginHorizontal: SPACING.lg,
    fontSize: FONT_SIZE.sm,
    color: COLORS.mutedText,
    fontWeight: FONT_WEIGHT.medium,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    borderRadius: RADIUS.lg,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.white,
    gap: SPACING.md,
  },
  socialButtonText: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.semibold,
    color: COLORS.foreground,
  },
  appleButton: {
    backgroundColor: COLORS.foreground,
    borderColor: COLORS.foreground,
  },
  appleButtonText: {
    color: COLORS.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.xxxl,
  },
  footerText: {
    fontSize: FONT_SIZE.md,
    color: COLORS.secondaryText,
  },
  footerLink: {
    fontSize: FONT_SIZE.md,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.semibold,
  },
});
