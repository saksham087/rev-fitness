import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function LoadingScreen() {
  const router = useRouter();

  useEffect(() => {
  
    const timer = setTimeout(() => {
      router.push('/index');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Background REV Logo */}
      <Image
        source={require('../assets/images/REV-LOGO-FIT.png')}
        style={styles.backgroundLogo}
        resizeMode="contain"
      />

      {/* App Icon */}
      <Image
        source={require('../assets/images/REV-LOGO-FIT.png')}
        style={styles.appIcon}
        resizeMode="contain"
      />

      {/* Main Text */}
      <Text style={styles.mainText}>REV Fitness customizes your personal plan.</Text>

      {/* Sub Text */}
      <Text style={styles.subText}>Customizes a Workout Plan...</Text>

      {/* Loading Bar */}
      <View style={styles.loadingBarContainer}>
        <LinearGradient
          colors={['#FF0000', '#FF6B35']}
          style={styles.loadingBar}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.7, y: 0 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backgroundLogo: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.1, // Adjust as needed for background effect
  },
  appIcon: {
    width: 120,
    height: 120,
    marginBottom: 40,
  },
  mainText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 32,
  },
  subText: {
    color: '#9DB2D4',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  loadingBarContainer: {
    width: width - 80,
    height: 8,
    backgroundColor: '#1C2333',
    borderRadius: 4,
    overflow: 'hidden',
  },
  loadingBar: {
    height: '100%',
    width: '70%',
  },
}); 