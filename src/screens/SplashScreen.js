import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { COLORS } from '../utils/theme';

export default function SplashScreen({ navigation }) {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => navigation.replace('Onboarding'), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoWrap, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.logoIcon}>🚀</Text>
        <Text style={styles.logoText}>Miller AI Delivery</Text>
        <Text style={styles.tagline}>Keep more. Earn more. Order easier.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  logoWrap: { alignItems: 'center' },
  logoIcon: { fontSize: 72, marginBottom: 16 },
  logoText: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 8 },
  tagline: { fontSize: 15, color: 'rgba(255,255,255,0.8)', fontWeight: '500' },
});
