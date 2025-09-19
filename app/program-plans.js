// app/programs-plans.js
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; 

export default function ProgramsPlans() {
  const router = useRouter();

  const plans = [
    {
      id: 1,
      name: 'Progressive Strength Program',
      image: require('../assets/images/program1.png'),
    },
    {
      id: 2,
      name: 'Pickleball Conditioning Program',
      image: require('../assets/images/program2.png'),
    },
    {
      id: 3,
      name: 'Yoga Workshops',
      image: require('../assets/images/program3.png'),
    },
    {
      id: 4,
      name: 'Custom Plans',
      image: require('../assets/images/program4.png'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Programs & Plans</Text>

      <View style={styles.grid}>
        {plans.map((plan) => (
          <TouchableOpacity
            key={plan.id}
            style={styles.card}
            onPress={() => router.push(`/plan-details?plan=${encodeURIComponent(plan.name)}`)}
          >
            <Image source={plan.image} style={styles.image} />
            <View style={styles.textWrapper}>
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planDesc}>
                Tap to see details and start your journey.
              </Text>
            </View>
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
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 40,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#10182F',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  image: {
    width: '100%',
    height: 150,
  },
  textWrapper: {
    padding: 12,
  },
  planName: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  planDesc: {
    fontSize: 14,
    color: '#ccc',
  },
});
