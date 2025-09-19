// app/otp-verification.js
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function OTPVerification() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const router = useRouter();

  // Countdown timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleOtpChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Banner with Gradient */}
      <ImageBackground
        source={require('../assets/images/man-women.png')} 
        style={styles.bannerImage}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(10,14,34,1)']}
          style={styles.gradientOverlay}
        >
          {/* Logo */}
          <Image
            source={require('../assets/images/REV-LOGO-FIT.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </LinearGradient>
      </ImageBackground>

      {/* OTP Section */}
      <View style={styles.otpContainer}>
        <View style={styles.timerRow}>
          <Text style={styles.timerLabel}>Time remaining:</Text>
          <Text style={styles.timerText}>
            {`0:${timer < 10 ? `0${timer}` : timer}`}
          </Text>
        </View>

        <View style={styles.otpBoxes}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
            />
          ))}
        </View>

     
        <TouchableOpacity 
          style={styles.resendButton}
          onPress={() => router.push('/login2')}
        >
          <Text style={styles.resendText}>Resend Code </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => router.push('/login2')}
        >
          <LinearGradient
            colors={['#FF0000', '#B22222']}
            style={styles.submitButton}
          >
            <Text style={styles.submitText}>Submit</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E22' },
  bannerImage: { width: '100%', height: 400 },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  logo: { width: 120, height: 40 },
  otpContainer: { padding: 20 },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  timerLabel: { color: '#fff', fontSize: 16 },
  timerText: { color: '#FF0000', fontSize: 16, fontWeight: 'bold' },
  otpBoxes: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  otpInput: {
    backgroundColor: '#0A0E22',
    borderRadius: 8,
    width: 50,
    height: 50,
    textAlign: 'center',
    fontSize: 18,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#1C2541',
  },
  resendButton: {
    backgroundColor: '#10182F',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 150,
  },
  resendText: { color: '#fff', fontSize: 16 },
  submitButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
