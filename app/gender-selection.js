import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function GenderSelection() {
  const router = useRouter();
  const [selectedGender, setSelectedGender] = useState(null);

  const handleGenderSelect = (gender) => {
    setSelectedGender(gender);
    
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      {/* Background Image */}
      <Image 
        source={require('../assets/images/REV-BACK.png')} 
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      
      {/* Content Overlay */}
      <View style={styles.contentOverlay}>
        {/* Header Section */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View style={styles.progressSection}>
            <Text style={styles.progressText}>1/10</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>

      
        <Text style={styles.title}>What's your Gender?</Text>
        <Text style={styles.subtitle}>Reach your at home or at the Gym</Text>

        {/* Gender Selection */}
        <View style={styles.genderContainer}>
          {/* Male Option */}
          <TouchableOpacity 
            style={styles.genderOption}
            onPress={() => handleGenderSelect('male')}
          >
            <Image 
              source={require('../assets/images/male.png')} 
              style={styles.genderImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {/* Female Option */}
          <TouchableOpacity 
            style={styles.genderOption}
            onPress={() => handleGenderSelect('female')}
          >
            <Image 
              source={require('../assets/images/female.png')} 
              style={styles.genderImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Next Button */}
        <TouchableOpacity 
          style={[
            styles.nextButton,
            selectedGender && styles.nextButtonActive
          ]}
          disabled={!selectedGender}
          onPress={() => router.push('/age-selection')}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '40%',
    marginLeft: 20,
    marginTop: 200,
    
  },
  contentOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 60,
  },
  backButton: {
    padding: 10,
  },
  progressSection: {
    alignItems: 'flex-end',
    marginRight: 100, 
    height: 50,
    width: 50,
    marginTop: 10,
    marginBottom: 10,
  },
  progressText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
  },
  progressBar: {
    width: 100,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
  },
  progressFill: {
    width: '10%',
    height: '100%',
    backgroundColor: '#E53935',
    borderRadius: 2,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#C4C4C4',
    textAlign: 'center',
    marginBottom: 80,
    lineHeight: 24,
  },
  genderContainer: {
    alignItems: 'center',
    marginBottom: 80,
  },
  genderOption: {
    marginBottom: 30,
  },
  genderImage: {
    width: 120,
    height: 120,
  },
  nextButton: {
    backgroundColor: '#E53935',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
  },
  nextButtonActive: {
    backgroundColor: '#E53935',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 