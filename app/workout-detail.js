
import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function WorkoutDetail() {
  const { workout, trainer } = useLocalSearchParams();
  const router = useRouter();

  
  const exercises = [
    { id: 1, name: 'Warm-up', duration: '5 min', image: require('../assets/images/ex1.png') },
    { id: 2, name: 'Main Workout', duration: '25 min', image: require('../assets/images/ex2.png') },
    { id: 3, name: 'Cooldown', duration: '5 min', image: require('../assets/images/ex3.png') },
  ];

  return (
    <ScrollView style={styles.container}>
      <Image
        source={require('../assets/images/workout-banner.png')}
        style={styles.banner}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title}>{workout}</Text>
        <Text style={styles.subTitle}>Trainer: {trainer}</Text>

        <Text style={styles.sectionTitle}>Exercises</Text>
        {exercises.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <View style={styles.cardInfo}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardDuration}>{item.duration}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.startButton} onPress={() => alert('Workout Started!')}>
          <Text style={styles.startButtonText}>Start Workout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  banner: {
    width: '100%',
    height: 240,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  subTitle: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#10182F',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: 100,
    height: 100,
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  cardName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardDuration: {
    color: '#ccc',
    fontSize: 14,
    marginTop: 4,
  },
  startButton: {
    backgroundColor: '#E53935',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
