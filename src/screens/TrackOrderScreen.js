import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { getOrderStatus } from '../services/api';

const STATUS_STEPS = ['confirmed', 'accepted', 'picked_up', 'delivered'];
const STATUS_LABELS = { confirmed: 'Order Confirmed', accepted: 'Driver On Way', picked_up: 'Out for Delivery', delivered: 'Delivered!' };
const STATUS_ICONS = { confirmed: '✅', accepted: '🚗', picked_up: '📦', delivered: '🎉' };

export default function TrackOrderScreen({ route, navigation }) {
  const { orderId } = route.params;
  const [order, setOrder] = useState({ status: 'confirmed', driverLocation: null });
  const slideAnim = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }).start();

    const poll = setInterval(async () => {
      try {
        const res = await getOrderStatus(orderId);
        setOrder(res.data);
        if (res.data.status === 'delivered') clearInterval(poll);
      } catch {}
    }, 5000);

    return () => clearInterval(poll);
  }, []);

  const currentStep = STATUS_STEPS.indexOf(order.status);
  const isDelivered = order.status === 'delivered';

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={StyleSheet.absoluteFillObject}
        provider={PROVIDER_GOOGLE}
        initialRegion={{ latitude: 54.9783, longitude: -1.6178, latitudeDelta: 0.05, longitudeDelta: 0.05 }}
      >
        {order.driverLocation && (
          <Marker coordinate={order.driverLocation} title="Your Driver">
            <View style={styles.driverMarker}><Text style={{ fontSize: 20 }}>🚗</Text></View>
          </Marker>
        )}
      </MapView>

      {/* Back */}
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      {/* Status Panel */}
      <Animated.View style={[styles.panel, { transform: [{ translateY: slideAnim }] }]}>
        <View style={styles.panelHandle} />

        <Text style={styles.panelIcon}>{STATUS_ICONS[order.status]}</Text>
        <Text style={styles.panelStatus}>{STATUS_LABELS[order.status]}</Text>
        <Text style={styles.panelOrderId}>Order #{orderId}</Text>

        {/* Progress */}
        <View style={styles.progressRow}>
          {STATUS_STEPS.map((step, i) => (
            <React.Fragment key={step}>
              <View style={[styles.progressDot, i <= currentStep && styles.progressDotActive]}>
                <Text style={styles.progressDotIcon}>{i <= currentStep ? '✓' : ''}</Text>
              </View>
              {i < STATUS_STEPS.length - 1 && (
                <View style={[styles.progressLine, i < currentStep && styles.progressLineActive]} />
              )}
            </React.Fragment>
          ))}
        </View>

        <View style={styles.progressLabels}>
          {STATUS_STEPS.map((step, i) => (
            <Text key={step} style={[styles.progressLabel, i <= currentStep && styles.progressLabelActive]}>
              {STATUS_LABELS[step].split(' ')[0]}
            </Text>
          ))}
        </View>

        {isDelivered ? (
          <TouchableOpacity style={styles.doneBtn} onPress={() => navigation.replace('MainTabs')}>
            <Text style={styles.doneBtnText}>Rate your order ⭐</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.eta}>Estimated delivery: ~{order.eta || '25'} mins</Text>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: { position: 'absolute', top: 52, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...SHADOWS.small },
  backText: { fontSize: 20, fontWeight: '700' },
  driverMarker: { backgroundColor: COLORS.primary, borderRadius: 20, padding: 6, borderWidth: 2, borderColor: '#fff' },
  panel: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40, ...SHADOWS.medium },
  panelHandle: { width: 40, height: 4, backgroundColor: COLORS.border, borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  panelIcon: { fontSize: 40, textAlign: 'center', marginBottom: 8 },
  panelStatus: { fontSize: 22, fontWeight: '900', color: COLORS.text, textAlign: 'center', marginBottom: 4 },
  panelOrderId: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center', marginBottom: 24 },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  progressDot: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.border, alignItems: 'center', justifyContent: 'center' },
  progressDotActive: { backgroundColor: COLORS.primary },
  progressDotIcon: { color: '#fff', fontSize: 12, fontWeight: '900' },
  progressLine: { flex: 1, height: 3, backgroundColor: COLORS.border },
  progressLineActive: { backgroundColor: COLORS.primary },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  progressLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: '600', textAlign: 'center', flex: 1 },
  progressLabelActive: { color: COLORS.primary },
  eta: { textAlign: 'center', fontSize: 15, color: COLORS.textMuted, fontWeight: '600' },
  doneBtn: { backgroundColor: COLORS.primary, borderRadius: 50, padding: 14, alignItems: 'center' },
  doneBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
