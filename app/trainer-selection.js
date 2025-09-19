
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TrainerSelection() {
  const router = useRouter();
  const { workoutName } = useLocalSearchParams(); 

  const trainers = [
    {
      id: 1,
      name: 'Alex Johnson',
      type: 'Main Instructor',
      image: require('../assets/images/trainer1.png'),
    },
    {
      id: 2,
      name: 'Sophie Lee',
      type: 'Challenger',
      image: require('../assets/images/trainer2.png'),
    },
    {
      id: 3,
      name: 'Michael Brown',
      type: 'Beginner-Friendly',
      image: require('../assets/images/trainer3.png'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Choose Your Trainer</Text>
      <Text style={styles.subHeader}>{workoutName || 'Select a workout'}</Text>

      {trainers.map((trainer) => (
        <TouchableOpacity
          key={trainer.id}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: '/workout-details',
              params: { trainer: trainer.name, workout: workoutName ?? '' },
            })
          }
        >
          <Image source={trainer.image} style={styles.trainerImage} />
          <View style={styles.textWrapper}>
            <Text style={styles.trainerName}>{trainer.name}</Text>
            <Text style={styles.trainerType}>{trainer.type}</Text>
          </View>
        </TouchableOpacity>
      ))}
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
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 50,
    marginLeft: 50,
  },
  subHeader: {
    fontSize: 20,
    color: '#aaa',
    marginBottom: 20,
    marginTop: 40,
  },
  card: {
    backgroundColor: '#10182F',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 12,
  },
  trainerImage: {
    width: 80,
    height: 80,
    borderRadius: 35,
    marginRight: 12,
  },
  textWrapper: {
    flex: 1,
  },
  trainerName: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  trainerType: {
    fontSize: 14,
    color: '#ccc',
  },
});
