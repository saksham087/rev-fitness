import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Onboarding3() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      {/* Skip Button */}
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

      
      <Image
        source={require('../assets/images/onboarding3.png')}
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
        {/* Title */}
        <Text style={styles.title}>
          See Your Progress Turn{'\n'}Into Results
        </Text>

        {/* Description */}
        <Text style={styles.description}>
          Visual graphs and insights help you stay{'\n'}motivated and track every milestone.
        </Text>

        {/* Dots Indicator */}
        <View style={styles.dotsContainer}>
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotActive} />
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/onboarding4')}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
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
    top: 40,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  logo: {
    width: 100, // Adjust as needed
    height: 100, // Adjust as needed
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
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 36,
  },
  description: {
    fontSize: 16,
    color: '#C4C4C4',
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
  homeIndicator: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    marginLeft: -20,
    width: 40,
    height: 4,
    backgroundColor: '#fff',
    borderRadius: 2,
  },
}); 