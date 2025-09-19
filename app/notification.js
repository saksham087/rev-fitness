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

export default function Notification() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header Image with Back Button */}
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/notification-header.png')}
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
            <View style={styles.backButtonIcon}>
             
            </View>
          </TouchableOpacity>
        </View>
        <Image
          source={require('../assets/images/notification1.png')}
          style={styles.notificationImage1}
          resizeMode="contain"
        />

        
        <Image
          source={require('../assets/images/notification2.png')}
          style={styles.notificationImage2}
          resizeMode="contain"
        />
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
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerContainer: {
    position: 'relative',
    width: width * 0.95,
  },
  headerImage: {
    width: width * 0.95,
    height: height * 0.1,
    marginBottom: 5,
  },
  backButton: {
    position: 'absolute',
    top: 10,
    left: 20,
    zIndex: 1,
  },
  backButtonIcon: {
    width: 30,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginLeft: -15,
  },
  notificationImage1: {
    width: width * 0.95,
    height: height * 0.7,
    marginVertical: 3,
    marginTop: -260,
    marginBottom: -300,
  },

  notificationImage2: {
    width: width * 0.95,
    height: height * 0.7,
    marginVertical: 3,
  },
}); 