import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../utils/theme';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const sendOTP = async () => {
    if (phone.length < 10) return Alert.alert('Enter a valid phone number');
    setLoading(true);
    try {
      await api.post('/auth/send-otp', { phone });
      setStep('otp');
    } catch (e) {
      Alert.alert('Error', 'Could not send OTP. Please try again.');
    }
    setLoading(false);
  };

  const verifyOTP = async () => {
    if (otp.length < 4) return Alert.alert('Enter the OTP sent to your phone');
    setLoading(true);
    try {
      const res = await api.post('/auth/verify-otp', { phone, otp });
      await login(res.data.user, res.data.token);
    } catch (e) {
      Alert.alert('Invalid OTP', 'Please check the code and try again.');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.emoji}>🚀</Text>
          <Text style={styles.title}>Miller AI Delivery</Text>
          <Text style={styles.subtitle}>
            {step === 'phone' ? 'Enter your phone number to continue' : `Enter the code sent to ${phone}`}
          </Text>
        </View>

        <View style={styles.form}>
          {step === 'phone' ? (
            <>
              <Text style={styles.label}>Phone Number</Text>
              <View style={styles.phoneRow}>
                <View style={styles.countryCode}><Text style={styles.countryText}>🇬🇧 +44</Text></View>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="7700 123456"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  maxLength={11}
                />
              </View>
              <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={sendOTP} disabled={loading}>
                <Text style={styles.btnText}>{loading ? 'Sending...' : 'Send Code'}</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.label}>Verification Code</Text>
              <TextInput
                style={[styles.input, styles.otpInput]}
                placeholder="000000"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                maxLength={6}
                textAlign="center"
              />
              <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={verifyOTP} disabled={loading}>
                <Text style={styles.btnText}>{loading ? 'Verifying...' : 'Verify & Continue'}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setStep('phone')} style={styles.back}>
                <Text style={styles.backText}>← Change number</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <Text style={styles.terms}>
          By continuing you agree to our Terms of Service and Privacy Policy.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 40 },
  emoji: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '900', color: COLORS.text, marginBottom: 8 },
  subtitle: { fontSize: 15, color: COLORS.textMuted, textAlign: 'center' },
  form: { gap: 16, marginBottom: 24 },
  label: { fontSize: 14, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  phoneRow: { flexDirection: 'row', gap: 10 },
  countryCode: { backgroundColor: COLORS.bg, borderWidth: 2, borderColor: COLORS.border, borderRadius: SIZES.radiusSm, padding: 14, justifyContent: 'center' },
  countryText: { fontSize: 15, fontWeight: '600' },
  phoneInput: { flex: 1, borderWidth: 2, borderColor: COLORS.border, borderRadius: SIZES.radiusSm, padding: 14, fontSize: 16, fontWeight: '600' },
  input: { borderWidth: 2, borderColor: COLORS.border, borderRadius: SIZES.radiusSm, padding: 14, fontSize: 16 },
  otpInput: { fontSize: 28, fontWeight: '900', letterSpacing: 12, height: 70 },
  btn: { backgroundColor: COLORS.primary, borderRadius: 50, padding: 16, alignItems: 'center' },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  back: { alignItems: 'center' },
  backText: { color: COLORS.textMuted, fontSize: 15 },
  terms: { fontSize: 12, color: COLORS.textMuted, textAlign: 'center', lineHeight: 18 },
});
