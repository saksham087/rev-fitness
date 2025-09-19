
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function WorkoutLibrary() {
  const router = useRouter();

  const workouts = [
    { id: 1, name: 'HIIT', image: require('../assets/images/workouts1.png') },
    { id: 2, name: 'Strength', image: require('../assets/images/workouts2.png') },
    { id: 3, name: 'Yoga', image: require('../assets/images/workout3.png') },
    { id: 4, name: 'Core', image: require('../assets/images/workout4.png') },
    { id: 5, name: 'Pilates', image: require('../assets/images/workout5.png') },
    { id: 6, name: 'Dance', image: require('../assets/images/workout6.png') },
    { id: 7, name: 'Cycling', image: require('../assets/images/workout7.png') },
    { id: 8, name: 'Rowing', image: require('../assets/images/workout8.png') },
    { id: 9, name: 'Kickboxing', image: require('../assets/images/workout9.png') },
    { id: 10, name: 'Treadmill', image: require('../assets/images/workout10.png') },
    { id: 11, name: 'Mindful Cooldown', image: require('../assets/images/workout11.png') },
    { id: 12, name: 'Meditation', image: require('../assets/images/workout12.png') },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Workout Library</Text>

      <View style={styles.grid}>
        {workouts.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => router.push(`/trainer-selection?workoutName=${item.name}`)}
          >
            <Image source={item.image} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    padding: 16,
  },
  header: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 40,
    marginTop: 50,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#10182F',
    borderRadius: 12,
    alignItems: 'center',
    width: '30%',
    marginBottom: 16,
    padding: 8,
  },
  image: {
    width: 100,
    height: 90,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
});
