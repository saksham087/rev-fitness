import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function AdjustDifficultyScreen() {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState('Much easier');

  const difficultyOptions = [
    'Much easier',
    'Little easier', 
    'Normal',
    'little harder',
    'Much Harder'
  ];

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/group-pic.png')}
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
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.circularButton}
          activeOpacity={0.7}
        >
          <Image
            source={require('../assets/images/back-icon.png')}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Workout Setting</Text>
        <TouchableOpacity style={styles.circularButton}>
          <Image
            source={require('../assets/images/notification-icon.png')}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
      </View>

      
      <View style={styles.contentOverlay}>
        <ScrollView showsVerticalScrollIndicator={false}>
          
          <Text style={styles.mainQuestion}>How would you like</Text>
          <Text style={styles.subQuestion}>Adjust your plan</Text>

         
          <View style={styles.options}>
            {difficultyOptions.map((option, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={styles.optionButton}
                onPress={() => setSelectedOption(option)}
              >
                <View style={styles.optionContent}>
                  <View style={styles.optionIconPlaceholder} />
                  <Text style={styles.optionTitle}>{option}</Text>
                </View>
                <View style={styles.radioButton}>
                  {selectedOption === option && (
                    <View style={styles.radioButtonSelected} />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

         
          <TouchableOpacity 
            style={styles.doneBtn}
            onPress={() => router.push('loading-screen')}
          >
            <LinearGradient
              colors={['#FF0000', '#C30000']}
              style={styles.gradientBtn}
            >
              <Text style={styles.doneBtnText}>Done</Text>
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
  bannerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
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
  headerOverlay: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    zIndex: 5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circularButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    width: 40,
    height: 40,
    
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: -10,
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
  mainQuestion: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 92,
    marginBottom: 8,
  },
  subQuestion: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.8,
  },
  options: {
    gap: 16,
    marginBottom: 40,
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
    backgroundColor: '#333',
    borderRadius: 20,
    marginRight: 12,
  },
  optionTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E53935',
  },
  doneBtn: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientBtn: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  doneBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 