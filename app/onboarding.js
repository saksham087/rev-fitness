import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* REV Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={require('../assets/images/REV-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Main Image */}
      <Image
        source={require('../assets/images/onboard1.png')}
        style={styles.mainImage}
        resizeMode="cover"
      />

      <LinearGradient
        colors={['rgba(10, 14, 34, 0)', 'rgba(10, 14, 34, 0.2)', 'rgba(10, 14, 34, 0.5)', 'rgba(10, 14, 34, 0.8)', '#0A0E22']}
        locations={[0, 0.3, 0.6, 0.85, 1]}
        style={styles.gradientOverlay}
      />

     
      <View style={styles.contentOverlay}>
       
        <Text style={styles.title}>
          Personalized Training{'\n'}That Adapts To You
        </Text>

        
        <Text style={styles.description}>
          Tailored fitness programs that evolve with{'\n'}your goals, progress, and feedback.
        </Text>

        
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
{/* Get Started Button */}
        <TouchableOpacity
          style={styles.getStartedButton}
          onPress={() => router.push('/onboarding2')}
        >
          <Text style={styles.getStartedText}>Get Started</Text>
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
    top: 50,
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
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#394259',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#E53935',
    width: 20,
  },
  getStartedButton: {
    backgroundColor: '#E53935',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  getStartedText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
