import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { COLORS } from '../utils/theme';

export default function OrderConfirmScreen({ route, navigation }) {
  const { orderId } = route.params;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 5, useNativeDriver: true }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.tick}>✅</Text>
        <Text style={styles.title}>Order Placed!</Text>
        <Text style={styles.orderId}>Order #{orderId}</Text>
        <Text style={styles.body}>
          Your order has been received. You'll get a WhatsApp confirmation shortly with live tracking.
        </Text>
      </Animated.View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.trackBtn} onPress={() => navigation.replace('TrackOrder', { orderId })}>
          <Text style={styles.trackBtnText}>Track My Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.replace('MainTabs')}>
          <Text style={styles.homeBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary, padding: 32, justifyContent: 'center' },
  content: { alignItems: 'center', marginBottom: 48 },
  tick: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 30, fontWeight: '900', color: '#fff', marginBottom: 8 },
  orderId: { fontSize: 16, color: 'rgba(255,255,255,0.7)', marginBottom: 20 },
  body: { fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 24 },
  actions: { gap: 12 },
  trackBtn: { backgroundColor: '#fff', borderRadius: 50, padding: 16, alignItems: 'center' },
  trackBtnText: { color: COLORS.primaryDark, fontSize: 17, fontWeight: '800' },
  homeBtn: { borderRadius: 50, padding: 16, alignItems: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  homeBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
