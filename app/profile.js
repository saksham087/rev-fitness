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

export default function Profile() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/profile-header.png')}
            style={styles.headerImage}
            resizeMode="contain"
          />
          <TouchableOpacity 
            style={styles.notificationIcon}
            onPress={() => {
              console.log('Notification icon pressed');
              router.push('/notification');
            }}
          >
            <View style={styles.notificationButton}>
            
            </View>
          </TouchableOpacity>
        </View>

        <Image
          source={require('../assets/images/profile1.png')}
          style={styles.profileImage1}
          resizeMode="contain"
        />

        
        <Image
          source={require('../assets/images/profile2.png')}
          style={styles.profileImage2}
          resizeMode="contain"
        />

       
        <Image
          source={require('../assets/images/profile3.png')}
          style={styles.profileImage3}
          resizeMode="contain"
        />

        <View style={styles.bottomNavigation}>
         
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Home button pressed');
              router.push('/mainscreen1');
            }}
          >
            <Image 
              source={require('../assets/images/home.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Video button pressed');
              router.push('/');
            }}
          >
            <Image 
              source={require('../assets/images/video.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Grid button pressed');
              router.push('/progress');
            }}
          >
            <Image 
              source={require('../assets/images/grid.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Share button pressed');
              router.push('/community');
            }}
          >
            <Image 
              source={require('../assets/images/share.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Profile button pressed');
              
            }}
          >
            <View style={styles.activeProfileButton}>
              <Image 
                source={require('../assets/images/profile.png')} 
                style={styles.navIcon}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>
        </View>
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
  notificationIcon: {
    position: 'absolute',
    top: 10,
    right: 20,
    zIndex: 1,
  },
  notificationButton: {
    width: 37,
    height: 37,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -18,
    marginTop: 18,
  },
  profileImage1: {
    width: width * 0.95,
    height: height * 0.25,
    marginVertical: 3,
  },
  profileImage2: {
    width: width * 0.95,
    height: height * 0.25,
    marginVertical: 3,
    marginTop: -20,
    
  },
  profileImage3: {
    width: 500,
    height: height * 0.45,
    marginVertical: 10,
    marginTop: -20,
    marginBottom: -80,
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: width,
    height: height * 0.1,
    backgroundColor: '#0A0E22',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    
  },
  navIcon: {
    width: 40,
    height: 40,
  },
  activeProfileButton: {
    backgroundColor: '#FF4444',
    borderRadius: 25,
    padding: 8,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
}); 