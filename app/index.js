import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import React from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

const workouts = [
  {
    id: 1,
    image: require('../assets/images/thumb1.png'),
  },
  {
    id: 2,
    image: require('../assets/images/thumb2.png'),
  },
  {
    id: 3,
    image: require('../assets/images/thumb3.png'),
  },
];

export default function TodayChallengeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.bannerWrapper}>
        <Image
          source={require('../assets/images/banner.png')}
          style={styles.banner}
          resizeMode="cover"
        />
        <Image
          source={require('../assets/images/Top-header.png')}
          style={styles.topHeader}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', '#0A0E22']}
          style={styles.bannerGradient}
          pointerEvents="none"
        />
        <Image
          source={require('../assets/images/dumbbell-icon.png')}
          style={styles.dumbbellIcon}
        />
      </View>

      <Text style={styles.challengeTitle}>Today Challenge</Text>

      <View style={styles.headerRow}>
        <Text style={styles.title}>Exercises</Text>
        <View style={styles.headerIcons}>
          <View style={styles.gridSettingsColumn}>
            <Image
              source={require('../assets/images/framebuttons.png')}
              style={styles.frameButtons}
            />
            <TouchableOpacity onPress={() => router.push('/workout-settings')}>
              <Image
                source={require('../assets/images/settings.png')}
                style={styles.settingsIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {workouts.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.imageWrapper}
          onPress={() => router.push('/workout-details')}
        >
          <Image source={item.image} style={styles.cardImage} />
        </TouchableOpacity>
      ))}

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
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0A0E22',
    flex: 1,
    padding: 0,
  },
  bannerWrapper: {
    position: 'relative',
    width: '100%',
    height: 326,
    marginBottom: 0,
  },
  banner: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  topHeader: {
    position: 'absolute',
    top: 10,
    left: 20,
    width: '90%',
    height: 40, // Adjust height as needed
    zIndex: 2,
  },
  bannerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 48, // Adjust for softness
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  dumbbellIcon: {
    position: 'absolute',
    top: 187, // Adjust this value to move up/down
    left: 18, // Adjust this value to move left/right
    width: 232, // Adjust size as needed
    height: 52,
    zIndex: 10,
  },
  bannerOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    padding: 24,
  },
  bannerButton: {
    position: 'absolute',
    width: 232,
    height: 72,
    left: 20,
    top: 180,
    backgroundColor: '#000614',
    borderWidth: 1,
    borderColor: '#072F63',
    borderRadius: 37,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 5,
  },

  bannerIcon: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  bannerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  bannerArrow: {
    backgroundColor: '#E53935',
    borderRadius: 20,
    padding: 8,
    marginLeft: 12,
   
  },
  arrowIcon: {
    width: 24,
    height: 24,
    tintColor: '#fff',
  },
  challengeTitle: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    marginLeft: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16, // Use padding instead of margin
    marginBottom: -30,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  iconRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 8,

  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    paddingRight: 1,
    paddingBottom: 0,
    paddingLeft: 0,
    gap: 8,
    width: 82.5,
    height: 25,
    flex: 0,
    order: 0,
    flexGrow: 0,
  },

  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  frameButtons: {
    width: 102, // Adjust size as needed
    height: 28,
    marginLeft: 30,
  },
  settingsIcon: {
    width: 82.5,
    height: 25,
    marginLeft: 52,
    marginTop: 16,
    tintColor: '#fff',
  },
  imageWrapper: {
    width: '100%',
    paddingHorizontal: 16,
    marginBottom: -10, // Reduce gap between images
    marginTop: 35,
  },
  cardImage: {
    width: '100%',
    height: 81, // Increased for clarity
    borderRadius: 16,
  },
  settingsText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 6,
  },
  gridSettingColumn: {
    flexDirection: 'column',
    alignItems: 'center',
    marginLeft: 12,
  },
  gridSettingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  gridSettingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: '#10182F',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    gap: 12,
  },
  smallCardImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  cardDetails: {
    flex: 1,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    backgroundColor: '#1C2333',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
  },
  pillText: {
    fontSize: 12,
    color: '#9DB2D4',
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: '#E53935',
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    height: 80,
    backgroundColor: 'rgba(10, 14, 34, 0.95)', 
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingBottom: 20,
    marginBottom: 20,
    marginTop: 20,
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
