import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { getOrderHistory } from '../services/api';

const STATUS_COLOR = { delivered: COLORS.primary, cancelled: '#e53e3e', pending: '#f6ad55', picked_up: '#3182ce' };

export default function OrderHistoryScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const res = await getOrderHistory();
      setOrders(res.data);
    } catch {
      setOrders(PLACEHOLDER_ORDERS);
    }
  };

  useEffect(() => { load(); }, []);

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fffe' }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyIcon}>🛵</Text><Text style={styles.emptyText}>No orders yet</Text></View>}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.restaurantName}>{item.restaurantName}</Text>
              <View style={[styles.statusBadge, { backgroundColor: STATUS_COLOR[item.status] || '#999' }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.orderItems}>{item.items?.map(i => i.name).join(', ')}</Text>
            <View style={styles.orderFooter}>
              <Text style={styles.orderDate}>{item.date}</Text>
              <Text style={styles.orderTotal}>£{item.total?.toFixed(2)}</Text>
            </View>
            {item.status === 'delivered' && (
              <TouchableOpacity style={styles.reorderBtn}>
                <Text style={styles.reorderText}>Reorder</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const PLACEHOLDER_ORDERS = [
  { id: '1', restaurantName: 'The Crown Kitchen', status: 'delivered', date: '10 Apr 2026', total: 18.47, items: [{ name: 'Classic Burger' }, { name: 'Loaded Fries' }] },
  { id: '2', restaurantName: 'Spice Garden', status: 'delivered', date: '8 Apr 2026', total: 24.90, items: [{ name: 'Chicken Tikka' }, { name: 'Naan' }] },
];

const styles = StyleSheet.create({
  header: { backgroundColor: COLORS.primary, paddingTop: 52, paddingBottom: 16, paddingHorizontal: 20 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#fff' },
  orderCard: { backgroundColor: '#fff', borderRadius: SIZES.radius, padding: 16, marginBottom: 12, ...SHADOWS.small },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  restaurantName: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  statusBadge: { borderRadius: 50, paddingHorizontal: 10, paddingVertical: 4 },
  statusText: { color: '#fff', fontSize: 11, fontWeight: '700', textTransform: 'uppercase' },
  orderItems: { fontSize: 13, color: COLORS.textMuted, marginBottom: 12 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  orderDate: { fontSize: 13, color: COLORS.textMuted },
  orderTotal: { fontSize: 15, fontWeight: '900', color: COLORS.text },
  reorderBtn: { marginTop: 12, borderWidth: 2, borderColor: COLORS.primary, borderRadius: 50, padding: 8, alignItems: 'center' },
  reorderText: { color: COLORS.primary, fontWeight: '800', fontSize: 14 },
  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 56, marginBottom: 12 },
  emptyText: { fontSize: 17, color: COLORS.textMuted, fontWeight: '600' },
});
