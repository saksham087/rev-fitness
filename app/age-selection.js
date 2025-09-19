import { useRouter } from 'expo-router';
import React, { useState } from 'react';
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

export default function AgeSelection() {
  const router = useRouter();
  const [selectedAge, setSelectedAge] = useState(32);

  const ages = Array.from({ length: 50 }, (_, i) => i + 18); // Ages 18-67

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                 {/* Header Image */}
         <View style={styles.headerContainer}>
           <Image
             source={require('../assets/images/ask-header.png')}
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
          {/* Title and Subtitle */}
          <Image
            source={require('../assets/images/ask1.png')}
            style={styles.titleImage}
            resizeMode="contain"
          />

          {/* Age Picker */}
          <View style={styles.agePickerContainer}>
            <Image
              source={require('../assets/images/ask2.png')}
              style={styles.agePickerImage}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Next Button */}
        <TouchableOpacity 
          style={styles.nextButtonContainer}
          onPress={() => {
            console.log('Next button pressed');
            router.push('/height-selection');
          }}
        >
          <Image
            source={require('../assets/images/ask3.png')}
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
    width: width * 0.60,
    height: height * 0.08,
    marginBottom: 10,
    marginLeft: 80,
    
    justifyContent: 'center',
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
   
    marginLeft: -10,
    marginTop: 10,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: width * 0.95,
  },
  titleImage: {
    width: width * 0.9,
    height: height * 0.15,
    marginBottom: 40,
  },
  agePickerContainer: {
    width: width * 0.8,
    height: height * 0.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  agePickerImage: {
    width: '100%',
    height: '100%',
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