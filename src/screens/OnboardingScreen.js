import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { COLORS, SIZES } from '../utils/theme';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', icon: '🍕', title: 'Order via WhatsApp', body: 'No app downloads for your customers. They just message to order — simple and instant.' },
  { id: '2', icon: '🚗', title: 'Live Order Tracking', body: 'Track your delivery in real time on a live map. Know exactly when your order arrives.' },
  { id: '3', icon: '💰', title: 'Great Value, Every Time', body: 'We charge restaurants less so you pay less. Fair prices, faster delivery, local businesses.' },
];

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        renderItem={({ item }) => (
          <View style={styles.slide}>
            <Text style={styles.slideIcon}>{item.icon}</Text>
            <Text style={styles.slideTitle}>{item.title}</Text>
            <Text style={styles.slideBody}>{item.body}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === currentIndex && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.btnNext} onPress={handleNext}>
          <Text style={styles.btnNextText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
        {currentIndex < slides.length - 1 && (
          <TouchableOpacity onPress={() => navigation.replace('Login')}>
            <Text style={styles.skip}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  slide: { width, flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  slideIcon: { fontSize: 80, marginBottom: 28 },
  slideTitle: { fontSize: 26, fontWeight: '900', color: COLORS.text, textAlign: 'center', marginBottom: 14 },
  slideBody: { fontSize: 16, color: COLORS.textMuted, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', paddingBottom: 20 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border, marginHorizontal: 4 },
  dotActive: { backgroundColor: COLORS.primary, width: 20 },
  footer: { padding: 24, paddingBottom: 40, gap: 12 },
  btnNext: { backgroundColor: COLORS.primary, borderRadius: 50, padding: 16, alignItems: 'center' },
  btnNextText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  skip: { textAlign: 'center', color: COLORS.textMuted, fontSize: 15 },
});
