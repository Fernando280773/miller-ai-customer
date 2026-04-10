import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  const MENU_ITEMS = [
    { icon: '📋', label: 'My Orders', onPress: () => navigation.navigate('Orders') },
    { icon: '📍', label: 'Saved Addresses', onPress: () => {} },
    { icon: '💳', label: 'Payment Methods', onPress: () => {} },
    { icon: '🔔', label: 'Notifications', onPress: () => {} },
    { icon: '❓', label: 'Help & Support', onPress: () => {} },
    { icon: '📄', label: 'Terms & Privacy', onPress: () => {} },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8fffe' }}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.[0] || '?'}</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Guest'}</Text>
        <Text style={styles.phone}>{user?.phone || ''}</Text>
      </View>

      <View style={styles.card}>
        {MENU_ITEMS.map((item, i) => (
          <TouchableOpacity key={i} style={[styles.menuRow, i < MENU_ITEMS.length - 1 && styles.menuRowBorder]} onPress={item.onPress}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={[styles.menuRow]} onPress={handleLogout}>
          <Text style={styles.menuIcon}>🚪</Text>
          <Text style={[styles.menuLabel, { color: '#e53e3e' }]}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>Miller AI Delivery v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: COLORS.primary, paddingTop: 52, paddingBottom: 32, alignItems: 'center', gap: 8 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 30, fontWeight: '900', color: '#fff' },
  name: { fontSize: 20, fontWeight: '900', color: '#fff' },
  phone: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  card: { backgroundColor: '#fff', margin: 16, marginBottom: 0, borderRadius: SIZES.radius, ...SHADOWS.small },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  menuIcon: { fontSize: 22, width: 28 },
  menuLabel: { flex: 1, fontSize: 16, color: COLORS.text, fontWeight: '600' },
  menuArrow: { fontSize: 22, color: COLORS.textMuted },
  version: { textAlign: 'center', fontSize: 13, color: COLORS.textMuted, margin: 24 },
});
