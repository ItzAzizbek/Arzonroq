import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

const STORAGE_KEY = '@arzonroq_user';
const ONBOARDING_KEY = '@arzonroq_onboarding_done';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [onboardingDone, setOnboardingDone] = useState(false);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const [userData, onboardingData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
      ]);
      if (userData) setUser(JSON.parse(userData));
      if (onboardingData === 'true') setOnboardingDone(true);
    } catch (e) {
      console.log('Failed to load user:', e);
    } finally {
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    // Mock Google sign-in for demo
    const mockUser = {
      id: 'google_user_1',
      name: 'Aziz Karimov',
      email: 'aziz@gmail.com',
      phone: '+998 (90) 123-45-67',
      provider: 'google',
      avatar: null,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    await completeOnboarding();
  }

  async function signInWithApple() {
    // Mock Apple sign-in for demo
    const mockUser = {
      id: 'apple_user_1',
      name: 'Aziz Karimov',
      email: 'aziz@icloud.com',
      phone: '+998 (90) 123-45-67',
      provider: 'apple',
      avatar: null,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    await completeOnboarding();
  }

  async function signInWithPhone(name, phone) {
    const mockUser = {
      id: 'phone_user_' + Date.now(),
      name: name || 'Foydalanuvchi',
      email: null,
      phone,
      provider: 'phone',
      avatar: null,
    };
    setUser(mockUser);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    await completeOnboarding();
  }

  async function signOut() {
    setUser(null);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }

  async function completeOnboarding() {
    setOnboardingDone(true);
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  }

  async function resetOnboarding() {
    setOnboardingDone(false);
    await AsyncStorage.removeItem(ONBOARDING_KEY);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        onboardingDone,
        signInWithGoogle,
        signInWithApple,
        signInWithPhone,
        signOut,
        completeOnboarding,
        resetOnboarding,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
