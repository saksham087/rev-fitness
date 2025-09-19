
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function PlanDetails() {
  const router = useRouter();
  const { plan } = useLocalSearchParams(); 

  return (
    <ScrollView style={styles.container}>
      
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      
      <Image
        source={require('../assets/images/plan-banner.png')} // Replace with correct image
        style={styles.bannerImage}
        resizeMode="cover"
      />

      
      <Text style={styles.title}>{plan}</Text>

      {/* Description */}
      <Text style={styles.description}>
        This is a structured program designed to help you achieve your fitness goals. 
        Follow the sessions daily to get the best results. More detailed plan info will 
        be updated here once provided by the client.
      </Text>

      
      <Text style={styles.subHeading}>Weekly Schedule</Text>
      <View style={styles.scheduleCard}>
        <Text style={styles.scheduleText}>Day 1: Full Body Workout</Text>
        <Text style={styles.scheduleText}>Day 2: Core & Cardio</Text>
        <Text style={styles.scheduleText}>Day 3: Yoga & Stretching</Text>
        <Text style={styles.scheduleText}>Day 4: Rest</Text>
        <Text style={styles.scheduleText}>Day 5: Strength Training</Text>
        <Text style={styles.scheduleText}>Day 6: Cycling</Text>
        <Text style={styles.scheduleText}>Day 7: Meditation & Recovery</Text>
      </View>
 {/* Start Plan Button */}
      <TouchableOpacity style={styles.startButton} onPress={() => alert(`Starting ${plan} plan...`)}>
        <Text style={styles.startButtonText}>Start Plan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    padding: 16,
  },
  backButton: {
    marginBottom: 10,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
  },
  bannerImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    color: '#ccc',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 20,
  },
  subHeading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  scheduleCard: {
    backgroundColor: '#10182F',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  scheduleText: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 4,
  },
  startButton: {
    backgroundColor: '#E53935',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 40,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
