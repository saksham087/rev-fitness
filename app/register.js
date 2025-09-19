// app/register.js
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Register() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      <View style={styles.bannerContainer}>
        <Image
          source={require('../assets/images/man.png')} 
          style={styles.bannerImage}
        />
        <LinearGradient
          colors={['transparent', '#0A0E22']}
          style={styles.gradientOverlay}
        />
        <Image
          source={require('../assets/images/REV-LOGO-FIT.png')} 
          style={styles.logoImage}
        />
      </View>

      {/* First and Last Name */}
      <View style={styles.row}>
        <View style={styles.inputContainerHalf}>
          <Text style={styles.label}>Frist Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Type here"
            placeholderTextColor="#aaa"
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.inputContainerHalf}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Type here"
            placeholderTextColor="#aaa"
            value={lastName}
            onChangeText={setLastName}
          />
        </View>
      </View>

      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Type your email"
          placeholderTextColor="#aaa"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Type your phone number"
          placeholderTextColor="#aaa"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Create Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Type your password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      
      <TouchableOpacity 
        style={styles.registerButton}
        onPress={() => router.push('/otp-verification')}
      >
        <Text style={styles.registerButtonText}>Register</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    paddingHorizontal: 20,
  },
  logoImage: {
    position: 'absolute',
    top: 40,
    left: 0,
    width: 100,
    height: 40,
    resizeMode: 'contain',
    zIndex: 10,
  },
  bannerContainer: {
    width: '100%',
    height: 400,
    position: 'relative',
  },
  bannerImage: {
    width: '120%',
    height: '100%',
    resizeMode: 'cover',
    marginLeft: -20,
  },
  gradientOverlay: {
    position: 'absolute',
    left: -20,
    right: -20,
    top: 190,
    bottom: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  inputContainer: {
    marginTop: 15,
  },
  inputContainerHalf: {
    width: '48%',
  },
  label: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#10182F',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: '#fff',
  },
  registerButton: {
    backgroundColor: 'linear-gradient(90deg, #FF0000, #990000)', // Can't use gradient directly here, needs LinearGradient from expo-linear-gradient
    backgroundColor: '#D81B1B',
    borderRadius: 10,
    paddingVertical: 15,
    marginTop: 25,
    alignItems: 'center',
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
