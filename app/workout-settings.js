import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function WorkoutSettingScreen() {
  const router = useRouter();

  const [voiceGuide, setVoiceGuide] = useState(true);
  const [autoCounting, setAutoCounting] = useState(true);
  const [volume, setVolume] = useState(0.5);

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/settings-bg.png')}
        style={styles.headerImage}
        resizeMode="cover"
      />
      
      
      <LinearGradient
        colors={['rgba(10, 14, 34, 0.3)', 'rgba(10, 14, 34, 0.4)', 'rgba(10, 14, 34, 0.6)', 'rgba(10, 14, 34, 0.8)', '#0A0E22']}
        locations={[0, 0.3, 0.6, 0.9, 1]}
        style={styles.bannerGradient}
        pointerEvents="none"
      />
      
      
      <View style={styles.logoOverlay}>
        <Image
          source={require('../assets/images/REV-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      
      
      <View style={styles.headerOverlay}>
        <View style={styles.headerRow}>
          <TouchableOpacity 
            onPress={() => {
              console.log('Back button pressed');
              router.back();
              
            }}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Image
              source={require('../assets/images/back-icon.png')}
              style={styles.icon}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Workout Setting</Text>
          <TouchableOpacity>
            <Image
              source={require('../assets/images/notification-icon.png')}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>

     
      <View style={styles.contentOverlay}>
        <ScrollView showsVerticalScrollIndicator={false}>
          
          <Text style={styles.greeting}>Good Morning!</Text>
          <Text style={styles.subtitle}>How Can I Help?</Text>

          
          <View style={styles.options}>
            {[
              { title: 'Adjust difficulty', subtitle: 'Feeling too hard/too easy', route: 'adjust-difficulty' },
              { title: 'Body issue', subtitle: 'I have injured areas', route: null },
              { title: 'training styles', subtitle: 'Choose from a variety of styles.', route: null }
            ].map((item, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={styles.optionButton}
                onPress={() => {
                  console.log('Button pressed:', item.title);
                  if (item.route) {
                    console.log('Navigating to:', item.route);
                    router.push(item.route);
                  }
                }}
              >
                <View style={styles.optionContent}>
                  <View style={styles.optionIconPlaceholder} />
                  <View style={styles.optionTextContainer}>
                    <Text style={styles.optionTitle}>{item.title}</Text>
                    <Text style={styles.optionSubtext}>{item.subtitle}</Text>
                  </View>
                </View>
                <Image
                  source={require('../assets/images/arrow-icon.png')}
                  style={styles.arrowIcon}
                />
              </TouchableOpacity>
            ))}

            
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.optionTitle}>Voice guide</Text>
                <Text style={styles.optionSubtext}>Stay consistent without</Text>
              </View>
              <Switch
                value={voiceGuide}
                onValueChange={setVoiceGuide}
                thumbColor="#fff"
                trackColor={{ true: '#E53935', false: '#999' }}
              />
            </View>

           
            <View style={styles.sliderRow}>
              <Slider
                style={{ flex: 1 }}
                minimumValue={0}
                maximumValue={1}
                minimumTrackTintColor="#E53935"
                maximumTrackTintColor="#ddd"
                value={volume}
                onValueChange={setVolume}
              />
              <Image
                source={require('../assets/images/volume-icon.png')}
                style={styles.icon}
              />
            </View>

            
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.optionTitle}>Auto Counting</Text>
                <Text style={styles.optionSubtext}>Stay consistent without</Text>
              </View>
              <Switch
                value={autoCounting}
                onValueChange={setAutoCounting}
                thumbColor="#fff"
                trackColor={{ true: '#E53935', false: '#999' }}
              />
            </View>

            
            <TouchableOpacity style={styles.optionButton}>
              <Text style={styles.optionTitle}>Rest Timer</Text>
              <Text style={styles.optionSubtext}>Stay consistent without</Text>
            </TouchableOpacity>
          </View>

          
          <TouchableOpacity style={styles.saveBtn}>
            <LinearGradient
              colors={['#FF0000', '#C30000']}
              style={styles.gradientBtn}
            >
              <Text style={styles.saveBtnText}>Save</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  headerImage: {
    width: '100%',
    height: 483,
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 240,
    left: 0,
    right: 0,
    height: 243,
    zIndex: 1,
  },
  headerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  icon: {
    width: 40,
    height: 40,
    
  },
  headerTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: -10,              
  },
  greeting: {
    color: '#fff',
    fontSize: 18,
    marginTop: 92,
  },
  subtitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  options: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#10182F',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIconPlaceholder: {
    width: 40,
    height: 40,
    marginRight: 12,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionSubtext: {
    color: '#ccc',
    fontSize: 13,
    marginTop: 4,
  },
  arrowIcon: {
    width: 24,
    height: 24,
    marginLeft: 10,
  },
  toggleRow: {
    backgroundColor: '#10182F',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sliderRow: {
    backgroundColor: '#10182F',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  saveBtn: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientBtn: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  overlay: {
    flex: 1,
    padding: 16,
    marginTop: -60,
    position: 'relative',
  },
  contentOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    padding: 16,
    paddingTop: 100,
  },
  logoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 150,
    height: 150,
    zIndex: 2,
    marginLeft: 24,
    marginTop: 60,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  darkOverlay: {
    position: 'absolute',
    top: 150,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  backButton: {
    zIndex: 10,
  },
  logoGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 100, // Adjust as needed for a smooth gradient
  },
  bannerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  greetingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 3,
  },
});
