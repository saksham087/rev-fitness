import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function HeightSelection() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/weight-header.png')}
            style={styles.headerImage}
            resizeMode="contain"
          />
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => {
              console.log('Back button pressed');
              router.back();
            }}
          >
            <Image
              source={require('../assets/images/back-icon.png')}
              style={styles.backButtonIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.contentContainer}>
          {/* Title */}
          <Image
            source={require('../assets/images/weight1.png')}
            style={styles.titleImage}
            resizeMode="contain"
          />

          {/* Height Display */}
          <Image
            source={require('../assets/images/weight2.png')}
            style={styles.heightDisplayImage}
            resizeMode="contain"
          />

          {/* Height Slider/Ruler */}
          <Image
            source={require('../assets/images/weight3.png')}
            style={styles.rulerImage}
            resizeMode="contain"
          />

          {/* Additional Image */}
          <Image
            source={require('../assets/images/weight4.png')}
            style={styles.additionalImage}
            resizeMode="contain"
          />
        </View>

        
        <TouchableOpacity 
          style={styles.nextButtonContainer}
          onPress={() => {
            console.log('Next button pressed - navigating to Health Goals');
            try {
              router.push('/health-goals');
            } catch (error) {
              console.log('Navigation error:', error);
            }
          }}
        >
          <Image
            source={require('../assets/images/Next.png')}
            style={styles.nextButtonImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerContainer: {
    position: 'relative',
    width: width * 0.95,
    marginBottom: 20,
  },
  headerImage: {
    width: width * 0.55,
    height: height * 0.08,
    marginBottom: 10,
    marginRight: -200,
    marginLeft: 90,
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 20,
    width: 40,
    height: 40,
    zIndex: 10,
  },
  backButtonIcon: {
    width: 40,
    height: 40,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.95,
    height: height * 0.65,
  },
  titleImage: {
    width: width * 0.9,
    height: height * 0.15,
    marginBottom: 30,
    marginTop: -100,
  },
  heightDisplayImage: {
    width: width * 0.9,
    height: height * 0.08,
    marginBottom: -30,
    marginTop: -50,
  },
  rulerImage: {
    width: width * 0.3,
    height: height * 0.55,
    marginBottom: 20,
    marginTop: -100,

  },
  additionalImage: {
    width: width * 0.60,
    height: height * 0.15,
    marginBottom: 20,
    marginTop: -230,
  },
  nextButtonContainer: {
    width: width * 0.9,
    height: height * 0.08,
    marginBottom: 20,
  },
  nextButtonImage: {
    width: '100%',
    height: '100%',
  },
});