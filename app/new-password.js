
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
export default function CreateNewPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      
      <ImageBackground
        source={require('../assets/images/new-pass-banner.png')} 
        style={styles.bannerImage}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(10,14,34,1)']}
          style={styles.gradientOverlay}
        >
         
          <Image
            source={require('../assets/images/REV-LOGO-FIT.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
        </LinearGradient>
      </ImageBackground>

     
      <View style={styles.form}>
        <Text style={styles.label}>Create New Password</Text>
        <TextInput
          style={styles.input}
          placeholder="***********"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Confirm New Password</Text>
        <TextInput
          style={styles.input}
          placeholder="***********"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        {/* Submit Button */}
        <TouchableOpacity onPress={() => router.push('/login2')}>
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
  form: { padding: 20 },
  label: { color: '#fff', fontSize: 14, marginBottom: 8, marginTop: 15 },
  input: {
    backgroundColor: '#10182F',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#fff',
  },
  submitButton: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 180,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
