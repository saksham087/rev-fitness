import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Login1() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      
      <View style={styles.imageSection}>
        
        <View style={styles.verticalSections}>
          <Image source={require('../assets/images/login1.png')} style={styles.verticalSection} />
          <Image source={require('../assets/images/login2.png')} style={styles.verticalSection} />
          <Image source={require('../assets/images/login3.png')} style={styles.verticalSection} />
        </View>

        
        <View style={styles.logoOverlay}>
          <View style={styles.logoContainer}>
            <Image 
              source={require('../assets/images/REV-LOGO-FIT.png')} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>

      {/* Bottom Section - Content */}
      <View style={styles.contentSection}>
        {/* Welcome Title */}
        <Text style={styles.welcomeTitle}>
          Welcome! Let's Customize{'\n'}Rev Fitness For Your Goals
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Generate and Track Your Fitness & Meal Plans{'\n'}Effectively Using Rev Ai
        </Text>

        {/* Auth Login Button */}
        <TouchableOpacity onPress={() => router.push('/login2')}>
          <Image 
            source={require('../assets/images/authlogin.png')} 
            style={styles.authIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Sign In Link */}
        <View style={styles.signInContainer}>
          <Text style={styles.signInText}>Already have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signInLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Home Indicator */}
      <View style={styles.homeIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  imageSection: {
    height: height * 0.6,
    position: 'relative',
  },
  verticalSections: {
    height: '100%',
    flexDirection: 'row',
  },
  verticalSection: {
    width: '33.33%',
    height: '100%',
    resizeMode: 'cover',
  },
  logoOverlay: {
    position: 'absolute',
    top: 440,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  
  
  logoImage: {
    width: 120,
    height: 500,
  },
  contentSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 20,
  },
  welcomeTitle: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  description: {
    fontSize: 16,
    color: '#C4C4C4',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  authIcon: {
    width: 354,
    height: 108,
    alignSelf: 'center',
    marginBottom: 10,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: '#fff',
    fontSize: 17,
  },
  signInLink: {
    color: '#E53935',
    fontSize: 17,
    fontWeight: '600',
  },
  
}); 