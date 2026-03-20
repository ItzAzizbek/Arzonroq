import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCheapestPrice } from '../data/mockData';

const AlertsContext = createContext(null);
const STORAGE_KEY = '@arzonroq_alerts';

export function AlertsProvider({ children }) {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    loadAlerts();
  }, []);

  async function loadAlerts() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) setAlerts(JSON.parse(data));
    } catch (e) {
      console.log('Failed to load alerts:', e);
    }
  }

  async function saveAlerts(newAlerts) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newAlerts));
    } catch (e) {
      console.log('Failed to save alerts:', e);
    }
  }

  function addAlert(productId, productName, targetPrice) {
    const currentPrice = getCheapestPrice(productId);
    const newAlert = {
      id: 'alert_' + Date.now(),
      productId,
      productName,
      targetPrice,
      currentPrice,
      createdAt: new Date().toISOString(),
      triggered: currentPrice <= targetPrice,
    };
    setAlerts((prev) => {
      const updated = [...prev, newAlert];
      saveAlerts(updated);
      return updated;
    });
  }

  function removeAlert(alertId) {
    setAlerts((prev) => {
      const updated = prev.filter((a) => a.id !== alertId);
      saveAlerts(updated);
      return updated;
    });
  }

  function hasAlertForProduct(productId) {
    return alerts.some((a) => a.productId === productId);
  }

  return (
    <AlertsContext.Provider value={{ alerts, addAlert, removeAlert, hasAlertForProduct }}>
      {children}
    </AlertsContext.Provider>
  );
}

export function useAlerts() {
  const context = useContext(AlertsContext);
  if (!context) throw new Error('useAlerts must be used within AlertsProvider');
  return context;
}
