import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { placeOrder } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CartScreen({ route, navigation }) {
  const { restaurant, items, total } = route.params;
  const { user } = useAuth();
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const deliveryFee = 1.99;
  const grandTotal = total + deliveryFee;

  const handleOrder = async () => {
    if (!address.trim()) return Alert.alert('Add your delivery address');
    setLoading(true);
    try {
      const res = await placeOrder({
        restaurantId: restaurant.id,
        items: items.map(i => ({ id: i.id, quantity: i.quantity, price: i.price })),
        deliveryAddress: address,
        notes,
        total: grandTotal,
        customerPhone: user?.phone,
        customerName: user?.name,
      });
      navigation.replace('OrderConfirm', { orderId: res.data.orderId });
    } catch {
      Alert.alert('Error', 'Could not place your order. Please try again.');
    }
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fffe' }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Cart</Text>
      </View>

      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🍽️ {restaurant.name}</Text>
          {items.map(item => (
            <View key={item.id} style={styles.cartRow}>
              <Text style={styles.cartQty}>{item.quantity}x</Text>
              <Text style={styles.cartName}>{item.name}</Text>
              <Text style={styles.cartPrice}>£{(item.price * item.quantity).toFixed(2)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📍 Delivery Address</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full address..."
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📝 Notes (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="Any instructions for the restaurant..."
            value={notes}
            onChangeText={setNotes}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>£{total.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery</Text>
            <Text style={styles.summaryValue}>£{deliveryFee.toFixed(2)}</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryTotal]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>£{grandTotal.toFixed(2)}</Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={[styles.orderBtn, loading && { opacity: 0.6 }]} onPress={handleOrder} disabled={loading}>
          <Text style={styles.orderBtnText}>{loading ? 'Placing Order...' : `Place Order · £${grandTotal.toFixed(2)}`}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, paddingTop: 52, paddingBottom: 16, paddingHorizontal: 16, gap: 12 },
  backBtn: { width: 36, height: 36, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  backText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#fff' },
  card: { backgroundColor: '#fff', margin: 16, marginBottom: 0, borderRadius: SIZES.radius, padding: 16, ...SHADOWS.small },
  cardTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 14 },
  cartRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  cartQty: { fontSize: 14, fontWeight: '700', color: COLORS.primary, width: 28 },
  cartName: { flex: 1, fontSize: 15, color: COLORS.text },
  cartPrice: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  input: { borderWidth: 2, borderColor: COLORS.border, borderRadius: SIZES.radiusSm, padding: 12, fontSize: 15, color: COLORS.text, textAlignVertical: 'top' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  summaryLabel: { fontSize: 15, color: COLORS.textMuted },
  summaryValue: { fontSize: 15, fontWeight: '700', color: COLORS.text },
  summaryTotal: { borderTopWidth: 2, borderTopColor: COLORS.border, marginTop: 8, paddingTop: 16 },
  totalLabel: { fontSize: 17, fontWeight: '900', color: COLORS.text },
  totalValue: { fontSize: 18, fontWeight: '900', color: COLORS.primary },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 32, backgroundColor: '#f8fffe' },
  orderBtn: { backgroundColor: COLORS.primary, borderRadius: 50, padding: 18, alignItems: 'center', ...SHADOWS.medium },
  orderBtnText: { color: '#fff', fontSize: 17, fontWeight: '900' },
});
