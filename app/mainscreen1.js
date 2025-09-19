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

export default function MainScreen1() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header Image with Notification Icon */}
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/main-screen-header.png')}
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
          source={require('../assets/images/main-screen1.png')}
          style={styles.mainImage1}
          resizeMode="contain"
        />

       
        <View style={{ position: 'relative' }}>
          <TouchableOpacity
            onPress={() => {
              console.log('Workouts button pressed - attempting navigation');
              try {
                router.push('/workout-library');
                console.log('Navigation successful');
              } catch (error) {
                console.log('Navigation error:', error);
              }
            }}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={{
              width: width * 1,
              height: height * 0.12,
              marginVertical: 8,
              marginBottom: -30,
              marginLeft: -280,
              marginTop: 40,
              
              zIndex: 10,
            }}
          >
            <Image
              source={require('../assets/images/workouts.png')}
              style={styles.workoutsImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <Image
          source={require('../assets/images/clarise.png')}
          style={styles.clariseImage}
          resizeMode="contain"
        />
        <Image
          source={require('../assets/images/meals.png')}
          style={styles.mealsImage}
          resizeMode="contain"
        />
        <TouchableOpacity
          onPress={() => {
            console.log('Plans button pressed - navigating to Program Plans');
            try {
              router.push('/program-plans');
            } catch (error) {
              console.log('Navigation error (plans):', error);
            }
          }}
          activeOpacity={0.7}
        >
          <Image
            source={require('../assets/images/plans.png')}
            style={styles.plansImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Main Screen 3 Image */}
        <Image
          source={require('../assets/images/main-screen3.png')}
          style={styles.mainImage3}
          resizeMode="contain"
        />

        {/* Bottom Navigation */}
        <View style={styles.bottomNavigation}>
          {/* Home Button */}
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Home button pressed');
              // Navigate to home or stay on current screen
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
              console.log('Attempting to navigate to /progress');
              try {
                router.push('/progress');
              } catch (error) {
                console.log('Navigation error:', error);
              }
            }}
          >
            <Image 
              source={require('../assets/images/grid.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

                     {/* Share Button */}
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
    height: height * 0.12,
    marginBottom: 10,
  },
  notificationIcon: {
    position: 'absolute',
    top: 10,
    right: 20,
    zIndex: 1,
  },
  notificationButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    marginLeft: 15,
    marginRight:-19,
    
  },
  mainImage1: {
    width: width * 1.8,
    height: height * 0.3,
    marginVertical: 0,
    marginBottom: -30,
  },
  workoutsImage: {
    width: '100%',
    height: '100%',
  },
  clariseImage: {
    width: width * 1,
    height: height * 0.12,
    marginVertical: 8,
    marginBottom: -30,
    marginTop:-70,
    marginRight: 90,


  },
  mealsImage: {
    width: width * 1,
    height: height * 0.12,
    marginVertical: 8,
    marginBottom: -30,
    marginTop:-70,
    marginLeft: 90,

  },
  plansImage: {
    width: width * 1,
    height: height * 0.12,
    marginVertical: 8,
    marginBottom: 30,
    marginTop:-69,
    marginLeft: 280,
  },
  
  mainImage3: {
    width: width * 0.95,
    height: height * 0.32,
    marginVertical: 8,
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: width,
    height: height * 0.1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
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
});
