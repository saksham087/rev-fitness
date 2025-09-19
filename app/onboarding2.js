import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Onboarding2() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      
      <TouchableOpacity 
        style={styles.skipButton}
        onPress={() => router.replace('/(tabs)')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

    
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/REV-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Main Image */}
      <Image
        source={require('../assets/images/onboarding2.png')}
        style={styles.mainImage}
        resizeMode="cover"
      />

      
      <LinearGradient
        colors={['rgba(10, 14, 34, 0)', 'rgba(10, 14, 34, 0.2)', 'rgba(10, 14, 34, 0.5)', 'rgba(10, 14, 34, 0.8)', '#0A0E22']}
        locations={[0, 0.3, 0.6, 0.85, 1]}
        style={styles.gradientOverlay}
      />

      {/* Content Overlay */}
      <View style={styles.contentOverlay}>
        {/* Title and Subtitle */}
        <Text style={styles.title}>Workout Anywhere With{'\n'}Full Flexibility</Text>
        <Text style={styles.subtitle}>
          Home or gym — train anytime with smart{'\n'}plans that fit your lifestyle.
        </Text>

        {/* Dots Indicator */}
        <View style={styles.dotsContainer}>
          <View style={styles.dotInactive} />
          <View style={styles.dotActive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/onboarding3')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  skipButton: {
    position: 'absolute',
    top: 70,
    right: 20,
    backgroundColor: '#E53935',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    zIndex: 10,
  },
  skipText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  logoContainer: {
    position: 'absolute',
    top: 70,
    left: 20,
    zIndex: 10,
  },
  logo: {
    width: 90,
    height: 90,
  },
  mainImage: {
    width: width,
    height: height * 0.65,
    position: 'absolute',
    top: 0,
  },
  gradientOverlay: {
    position: 'absolute',
    top: height * 0.15,
    left: 0,
    right: 0,
    bottom: 300,
    zIndex: 5,
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0A0E22',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 40,
    zIndex: 6,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 36,
  },
  subtitle: {
    color: '#A5A5A5',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  dotActive: {
    width: 20,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53935',
    marginHorizontal: 4,
  },
  dotInactive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#394259',
    marginHorizontal: 4,
  },
  button: {
    backgroundColor: '#E53935',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
  