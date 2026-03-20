import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { COLORS } from '../constants/theme';

export default function Index() {
  const { user, loading, onboardingDone } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!onboardingDone || !user) {
      router.replace('/onboarding');
    } else {
      router.replace('/(tabs)');
    }
  }, [user, loading, onboardingDone]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});
