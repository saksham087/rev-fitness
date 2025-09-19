
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function FitnessLevel() {
  const router = useRouter();
  const [selectedLevel, setSelectedLevel] = useState('');

  const fitnessLevels = [
    { title: 'Beginner', description: 'A body after exercise or a long rest' },
    { title: 'Intermediate', description: 'I practice regularly and understand the exercises.' },
    { title: 'Advanced', description: 'Years of training and challenges are needed.' },
    { title: 'Not Sure / Help Me Decide', description: 'Let the app guide me based on my goals.' },
  ];

  const handleNext = () => {
    if (!selectedLevel) return;
    router.push({
      pathname: '/next-screen', 
      pathname: '/health-issues',
      params: { level: selectedLevel }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(7 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>7/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>What's your Fitness Level?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {fitnessLevels.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, selectedLevel === item.title && styles.cardSelected]}
            onPress={() => setSelectedLevel(item.title)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <View style={[styles.radioOuter, selectedLevel === item.title && styles.radioOuterSelected]}>
              {selectedLevel === item.title && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, !selectedLevel && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={!selectedLevel}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E22' },
  progressWrapper: { height: 4, backgroundColor: '#263047', width: '100%' },
  progressBar: { height: 4, backgroundColor: '#E53935', marginTop:35, marginLeft:50,},
  stepText: { color: '#fff', alignSelf: 'flex-end', paddingRight: 16, marginTop: 20,marginBottom:30, },
  question: { color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 16 },
  subText: { color: '#AAB7D0', fontSize: 14, marginBottom: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10182F',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#10182F',
  },
  cardSelected: {
    borderColor: '#E53935',
    backgroundColor: '#16203D',
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  cardDescription: { color: '#AAB7D0', fontSize: 12, marginTop: 4 },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#AAB7D0',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  radioOuterSelected: { borderColor: '#E53935' },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E53935',
  },
  nextBtn: {
    backgroundColor: '#E53935',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 30,
  },
  nextBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
