import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput, RefreshControl } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { useAuth } from '../context/AuthContext';
import { getRestaurants } from '../services/api';

const SERVICES = [
  { id: '1', icon: '🍕', label: 'Food Delivery', color: '#fff3e8' },
  { id: '2', icon: '🛒', label: 'Grocery', color: '#e8f5e9' },
  { id: '3', icon: '🚕', label: 'Taxi', color: '#e8f0ff' },
];

export default function HomeScreen({ navigation }) {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const res = await getRestaurants();
      setRestaurants(res.data);
    } catch {
      // show placeholder data in dev
      setRestaurants(PLACEHOLDER_RESTAURANTS);
    }
  };

  useEffect(() => { load(); }, []);

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <ScrollView style={styles.container} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi {firstName} 👋</Text>
          <Text style={styles.subGreeting}>What would you like today?</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{firstName[0]}</Text></View>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search restaurants..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor={COLORS.textMuted}
        />
      </View>

      {/* Services */}
      <Text style={styles.sectionTitle}>Our Services</Text>
      <View style={styles.servicesRow}>
        {SERVICES.map(s => (
          <TouchableOpacity key={s.id} style={[styles.serviceCard, { backgroundColor: s.color }]}>
            <Text style={styles.serviceIcon}>{s.icon}</Text>
            <Text style={styles.serviceLabel}>{s.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Restaurants */}
      <Text style={styles.sectionTitle}>Nearby Restaurants</Text>
      {filtered.map(r => (
        <TouchableOpacity key={r.id} style={styles.restaurantCard} onPress={() => navigation.navigate('Menu', { restaurant: r })}>
          <View style={styles.restaurantImg}>
            <Text style={{ fontSize: 36 }}>{r.icon || '🍽️'}</Text>
          </View>
          <View style={styles.restaurantInfo}>
            <Text style={styles.restaurantName}>{r.name}</Text>
            <Text style={styles.restaurantMeta}>{r.cuisine} · {r.deliveryTime} mins</Text>
            <View style={styles.restaurantTags}>
              <View style={styles.tag}><Text style={styles.tagText}>Free delivery</Text></View>
              <View style={[styles.tag, { backgroundColor: COLORS.primaryLight }]}><Text style={[styles.tagText, { color: COLORS.primaryDark }]}>10% off</Text></View>
            </View>
          </View>
          <View style={styles.restaurantRating}>
            <Text style={styles.ratingText}>⭐ {r.rating || '4.8'}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const PLACEHOLDER_RESTAURANTS = [
  { id: '1', name: 'The Crown Kitchen', cuisine: 'British', deliveryTime: '25', rating: '4.9', icon: '🍔' },
  { id: '2', name: 'Spice Garden', cuisine: 'Indian', deliveryTime: '30', rating: '4.7', icon: '🍛' },
  { id: '3', name: 'Pizza Corner', cuisine: 'Italian', deliveryTime: '20', rating: '4.8', icon: '🍕' },
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fffe' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56, backgroundColor: COLORS.primary },
  greeting: { fontSize: 22, fontWeight: '900', color: '#fff' },
  subGreeting: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '900', fontSize: 18 },
  searchRow: { flexDirection: 'row', alignItems: 'center', margin: 16, backgroundColor: '#fff', borderRadius: SIZES.radius, paddingHorizontal: 14, ...SHADOWS.small },
  searchIcon: { fontSize: 18, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, height: 48, color: COLORS.text },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginHorizontal: 16, marginTop: 8, marginBottom: 12 },
  servicesRow: { flexDirection: 'row', gap: 12, marginHorizontal: 16, marginBottom: 8 },
  serviceCard: { flex: 1, borderRadius: SIZES.radius, padding: 16, alignItems: 'center', gap: 8 },
  serviceIcon: { fontSize: 28 },
  serviceLabel: { fontSize: 13, fontWeight: '700', color: COLORS.text },
  restaurantCard: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 12, borderRadius: SIZES.radius, overflow: 'hidden', ...SHADOWS.small },
  restaurantImg: { width: 90, height: 90, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  restaurantInfo: { flex: 1, padding: 12 },
  restaurantName: { fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 4 },
  restaurantMeta: { fontSize: 13, color: COLORS.textMuted, marginBottom: 8 },
  restaurantTags: { flexDirection: 'row', gap: 6 },
  tag: { backgroundColor: '#f0f0f0', borderRadius: 50, paddingHorizontal: 8, paddingVertical: 3 },
  tagText: { fontSize: 11, fontWeight: '700', color: COLORS.textMuted },
  restaurantRating: { padding: 12, justifyContent: 'flex-start' },
  ratingText: { fontSize: 13, fontWeight: '700', color: COLORS.text },
});
