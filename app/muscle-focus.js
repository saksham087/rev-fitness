
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function MuscleFocus() {
  const router = useRouter();
  const [selectedFocus, setSelectedFocus] = useState('');

  const focusOptions = [
    { title: 'Chest, Arms, Shoulders', description: 'muscle definition in the upper body.' },
    { title: 'Butt, Quads, Hamstrings, Calves', description: 'Improve lower body shape, and stability.' },
    { title: 'Core – Abs & Obliques', description: 'Strengthen your core for better posture.' },
    { title: 'Full Body', description: 'Balanced training for all muscle groups.' },
    { title: 'Mobility & Flexibility', description: 'Improve range of motion and reduce tightness.' },
    { title: 'Cardio & Endurance', description: 'Focus on heart health, and fat burning.' },
    { title: 'Rehab / Recovery Focused', description: 'Gentle training for recovering from injury.' },
    { title: 'Posture & Alignment Training', description: 'people with back/neck issues.' },
  ];

  const handleNext = () => {
    if (!selectedFocus) return;
    
    router.push({
      pathname: '/home', 
      pathname: '/subscription',
      params: { focusArea: selectedFocus }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(10 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>10/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>Target Muscle Groups or Focus Areas?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {focusOptions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, selectedFocus === item.title && styles.cardSelected]}
            onPress={() => setSelectedFocus(item.title)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <View style={[styles.radioOuter, selectedFocus === item.title && styles.radioOuterSelected]}>
              {selectedFocus === item.title && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, !selectedFocus && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={!selectedFocus}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E22' },
  progressWrapper: { height: 4, backgroundColor: '#263047', width: '100%' , marginTop:50, marginLeft:40,},
  progressBar: { height: 4, backgroundColor: '#E53935' },
  stepText: { color: '#fff', alignSelf: 'flex-end', paddingRight: 16, marginTop: 4 ,},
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
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: '700', marginTop:20, },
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
