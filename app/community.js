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

export default function Community() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/community-header.png')}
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

        {/* Community 1 Image */}
        <Image
          source={require('../assets/images/community1.png')}
          style={styles.communityImage1}
          resizeMode="contain"
        />

        {/* Community 2 Image */}
        <Image
          source={require('../assets/images/community2.png')}
          style={styles.communityImage2}
          resizeMode="contain"
        />

        {/* Community 3 Image */}
        <Image
          source={require('../assets/images/community3.png')}
          style={styles.communityImage3}
          resizeMode="contain"
        />

        {/* Community 4 Image */}
        <Image
          source={require('../assets/images/community4.png')}
          style={styles.communityImage4}
          resizeMode="contain"
        />

        {/* Bottom Navigation */}
        <View style={styles.bottomNavigation}>
          {/* Home Button */}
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

          {/* Video/Play Button */}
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

          {/* Grid/Menu Button */}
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

          {/* Share Button - Active */}
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Share button pressed');
              
            }}
          >
            <View style={styles.activeShareButton}>
              <Image 
                source={require('../assets/images/share.png')} 
                style={styles.navIcon}
                resizeMode="contain"
              />
            </View>
          </TouchableOpacity>

                     {/* Profile Button */}
           <TouchableOpacity 
             style={styles.navButton}
             onPress={() => {
               console.log('Profile button pressed');
               router.push('/profile');
             }}
           >
            <Image 
              source={require('../assets/images/profile.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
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
    marginBottom: -70,
  },
  notificationIcon: {
    position: 'absolute',
    top: 10,
    right: 20,
    zIndex: 1,
  },
  notificationButton: {
    width: 35,
    height: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop:10,
    marginRight:-15,

  },
  communityImage1: {
    width: width * 0.95,
    height: height * 0.38,
    marginVertical: 3,
    marginBottom: -90,
  },
  communityImage2: {
    width: width * 0.95,
    height: height * 0.18,
    marginVertical: 3,
    marginBottom: -90,
  },
  communityImage3: {
    width: width * 0.95,
    height: height * 0.18,
    marginVertical: 3,
  },
  communityImage4: {
    width: width * 0.95,
    height: height * 0.78,
    marginVertical: 3,
    marginTop: -150,
    marginBottom: -190,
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
    marginBottom: -30,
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
  activeShareButton: {
    backgroundColor: '#FF4444',
    borderRadius: 25,
    padding: 8,
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
}); 