
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HealthIssues() {
  const router = useRouter();
  const [selectedIssue, setSelectedIssue] = useState('');

  const healthIssues = [
    { title: "I'm Generally Healthy", description: 'No medical issues to consider in planning.' },
    { title: 'Recovering from Recent Injury', description: 'Should trigger rehab-focused.' },
    { title: 'Joint Pain', description: 'Difficulty with movements or lunges.' },
    { title: 'Heart Conditions', description: 'Medically approved training only.' },
    { title: 'High or Low Blood Pressure', description: 'Inverted movements if necessary.' },
    { title: 'Asthma or Breathing Issues', description: 'Cardio intensity should be customized.' },
    { title: 'Blood Sugar Management', description: 'Energy planning needs adjustment.' },
    { title: 'Lower or Upper Back Problems', description: 'Modify exercises like deadlifts.' },
    { title: 'Chronic Fatigue, Fibromyalgia', description: 'Requires lower volume + more recovery days.' },
    { title: 'Ankle , Foot Injuries', description: 'Affects balance and weight-bearing exercises.' },
  ];

  const handleNext = () => {
    if (!selectedIssue) return;
    router.push({
      pathname: '/next-screen', 
      pathname: '/diet-preferences',
      params: { issue: selectedIssue }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(8 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>8/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>Any Health Issues?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {healthIssues.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, selectedIssue === item.title && styles.cardSelected]}
            onPress={() => setSelectedIssue(item.title)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <View style={[styles.radioOuter, selectedIssue === item.title && styles.radioOuterSelected]}>
              {selectedIssue === item.title && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, !selectedIssue && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={!selectedIssue}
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
  progressBar: { height: 4, backgroundColor: '#E53935' , width:80 , marginTop:40, marginLeft:10,},
  stepText: { color: '#fff', alignSelf: 'flex-end', paddingRight: 12, marginTop: 30 },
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
