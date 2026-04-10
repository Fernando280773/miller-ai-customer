import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { getRestaurantMenu } from '../services/api';

export default function MenuScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      const res = await getRestaurantMenu(restaurant.id);
      setMenu(res.data);
    } catch {
      setMenu(PLACEHOLDER_MENU);
    }
  };

  const addToCart = (item) => {
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  };

  const removeFromCart = (item) => {
    setCart(prev => {
      const next = { ...prev };
      if (next[item.id] > 1) next[item.id]--;
      else delete next[item.id];
      return next;
    });
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = menu.reduce((total, item) => total + (cart[item.id] || 0) * item.price, 0);

  const goToCart = () => {
    const cartItems = menu
      .filter(item => cart[item.id])
      .map(item => ({ ...item, quantity: cart[item.id] }));
    navigation.navigate('Cart', { restaurant, items: cartItems, total: cartTotal });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f8fffe' }}>
      {/* Restaurant Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{restaurant.name}</Text>
          <Text style={styles.headerMeta}>⭐ {restaurant.rating} · {restaurant.deliveryTime} mins delivery</Text>
        </View>
      </View>

      <ScrollView>
        <View style={styles.heroCard}>
          <Text style={{ fontSize: 60 }}>{restaurant.icon || '🍽️'}</Text>
          <Text style={styles.heroName}>{restaurant.name}</Text>
          <Text style={styles.heroCuisine}>{restaurant.cuisine}</Text>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>✓ WhatsApp ordering</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Menu</Text>
        {menu.map(item => (
          <View key={item.id} style={styles.menuItem}>
            <View style={styles.menuItemImg}>
              <Text style={{ fontSize: 32 }}>{item.icon || '🍽️'}</Text>
            </View>
            <View style={styles.menuItemInfo}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemDesc}>{item.description}</Text>
              <Text style={styles.menuItemPrice}>£{item.price.toFixed(2)}</Text>
            </View>
            <View style={styles.qtyControl}>
              {cart[item.id] ? (
                <>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item)}>
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{cart[item.id]}</Text>
                </>
              ) : null}
              <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnAdd]} onPress={() => addToCart(item)}>
                <Text style={[styles.qtyBtnText, { color: '#fff' }]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        <View style={{ height: 120 }} />
      </ScrollView>

      {cartCount > 0 && (
        <View style={styles.cartBar}>
          <TouchableOpacity style={styles.cartBtn} onPress={goToCart}>
            <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{cartCount}</Text></View>
            <Text style={styles.cartBtnText}>View Cart</Text>
            <Text style={styles.cartBtnPrice}>£{cartTotal.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const PLACEHOLDER_MENU = [
  { id: '1', name: 'Classic Burger', description: 'Beef patty, lettuce, tomato, cheese', price: 7.99, icon: '🍔' },
  { id: '2', name: 'Chicken Wrap', description: 'Crispy chicken, salad, mayo', price: 6.49, icon: '🌯' },
  { id: '3', name: 'Loaded Fries', description: 'Seasoned fries with cheese sauce', price: 3.99, icon: '🍟' },
  { id: '4', name: 'Soft Drink', description: 'Coke, Pepsi, Sprite', price: 1.50, icon: '🥤' },
];

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, paddingTop: 52, paddingBottom: 16, paddingHorizontal: 16, gap: 12 },
  backBtn: { width: 36, height: 36, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  backText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerInfo: {},
  headerName: { fontSize: 18, fontWeight: '900', color: '#fff' },
  headerMeta: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  heroCard: { backgroundColor: COLORS.primaryLight, alignItems: 'center', padding: 28, margin: 16, borderRadius: SIZES.radius },
  heroName: { fontSize: 20, fontWeight: '900', color: COLORS.text, marginTop: 8 },
  heroCuisine: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  heroBadge: { marginTop: 10, backgroundColor: COLORS.primary, borderRadius: 50, paddingHorizontal: 14, paddingVertical: 5 },
  heroBadgeText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '800', paddingHorizontal: 16, marginBottom: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10, borderRadius: SIZES.radius, overflow: 'hidden', ...SHADOWS.small },
  menuItemImg: { width: 80, height: 80, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  menuItemInfo: { flex: 1, padding: 12 },
  menuItemName: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  menuItemDesc: { fontSize: 12, color: COLORS.textMuted, marginTop: 2, lineHeight: 17 },
  menuItemPrice: { fontSize: 16, fontWeight: '900', color: COLORS.primary, marginTop: 6 },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingRight: 12 },
  qtyBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
  qtyBtnAdd: { backgroundColor: COLORS.primary },
  qtyBtnText: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  qtyNum: { fontSize: 16, fontWeight: '900', minWidth: 20, textAlign: 'center' },
  cartBar: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 32, backgroundColor: 'transparent' },
  cartBtn: { backgroundColor: COLORS.primary, borderRadius: 50, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, ...SHADOWS.medium },
  cartBadge: { backgroundColor: '#fff', width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  cartBadgeText: { color: COLORS.primary, fontWeight: '900', fontSize: 12 },
  cartBtnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  cartBtnPrice: { color: 'rgba(255,255,255,0.9)', fontWeight: '700', fontSize: 15 },
});
