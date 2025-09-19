import { router } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function WorkoutDetailsScreen() {
  return (
    <ScrollView style={styles.container}>
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Image
            source={require('../assets/images/back-icon.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Text</Text>
        <TouchableOpacity>
          <Image
            source={require('../assets/images/notification-icon.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>

      
      <View style={styles.videoContainer}>
        <Image
          source={require('../assets/images/workout-video-thumb.png')}
          style={styles.video}
        />
       
      </View>

      
      <View style={styles.tagRow}>
        <Text style={styles.beginnerTag}>● Beginner</Text>
      </View>

      <View style={styles.detailRow}>
        <Text style={styles.label}>Upper Body Strength</Text>
        <View style={styles.metrics}>
          <Text style={styles.metric}>🔥 200 Kcal</Text>
          <Text style={styles.metric}>⏱ 15 Mints</Text>
        </View>
      </View>

      
      <View style={styles.instructionBox}>
        <Text style={styles.instructionHeading}>INSTRUCTIONS</Text>
        <Text style={styles.instructionText}>
          It is crucial for various daily activities like lifting objects and
          carrying groceries, as well as for specific activities like sports and
          fitness. Building upper body
        </Text>
      </View>

      
      <Text style={styles.focusTitle}>Focus Area</Text>
      <View style={styles.tags}>
        {['Abs', 'Glutes', 'Lower Back', 'Calves', 'Quadriceps'].map((area, index) => (
          <Text key={index} style={styles.focusTag}>
            {area}
          </Text>
        ))}
      </View>

      
      <Image
        source={require('../assets/images/muscle-group.png')}
        style={styles.muscleImage}
        resizeMode="contain"
      />

      
      <TouchableOpacity style={styles.startButton} onPress={() => router.push('/workout-details')}>
        <Text style={styles.startButtonText}>Start</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 16,
  },
  icon: {
    width: 40,
    height: 40,
    
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  videoContainer: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  playIcon: {
    position: 'absolute',
    top: '40%',
    left: '44%',
    width: 40,
    height: 40,
  },
  tagRow: {
    marginTop: 10,
    marginBottom: 8,
  },
  beginnerTag: {
    color: '#00C853',
    fontSize: 14,
    fontWeight: '500',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  metrics: {
    flexDirection: 'row',
    gap: 12,
  },
  metric: {
    color: '#bbb',
    fontSize: 14,
    marginLeft: 10,
  },
  instructionBox: {
    marginTop: 20,
    backgroundColor: '#121831',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1E2C4D',
  },
  instructionHeading: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  instructionText: {
    color: '#bbb',
    fontSize: 13,
  },
  focusTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  focusTag: {
    backgroundColor: '#1A213C',
    color: '#88FFCC',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    fontSize: 13,
    marginRight: 8,
    marginBottom: 8,
  },
  muscleImage: {
    width: '100%',
    height: 200,
    marginTop: 16,
    marginBottom: -60,
  },
  startButton: {
    backgroundColor: '#E53935',
    paddingVertical: 14,
    borderRadius: 24,
    marginVertical: 24,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
