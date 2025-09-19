
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PrimaryHealthGoals() {
  const router = useRouter();
  const [selectedGoal, setSelectedGoal] = useState(null);

  const goals = [
    { id: 1, title: 'Lose Body Fat', desc: 'Reduce body fat percentage and get leaner.' },
    { id: 2, title: 'Build Muscle', desc: 'Increase muscle mass and strength.' },
    { id: 3, title: 'Maintain My Current Shape', desc: 'Stay consistent without major changes.' },
    { id: 4, title: 'Improve My Overall Health', desc: 'Feel better, have more energy, and stay active.' },
    { id: 5, title: 'Improve Mental Health', desc: 'Boost mood, mindfulness, and relaxation.' },
    { id: 6, title: 'Improve Cardiovascular Health', desc: 'Enhance heart function, stamina, and breathing.' },
    { id: 7, title: 'Fix My Posture', desc: 'Address imbalances, aches.' },
    { id: 8, title: 'Improve My Nutrition Habits', desc: 'Eat better, track meals, and reach nutrition goals.' },
    { id: 9, title: 'Increase My Daily Activity Level', desc: 'Move more, reduce sitting, and stay lightly active.' },
  ];

  const handleNext = () => {
    if (!selectedGoal) return;
  
    router.push({
      pathname: '/equipment-selection',
      params: { goal: goals.find(g => g.id === selectedGoal).title }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(5 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>5/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>What's your Prime Health Goals?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {goals.map((goal) => (
          <TouchableOpacity
            key={goal.id}
            style={[styles.card, selectedGoal === goal.id && styles.cardSelected]}
            onPress={() => setSelectedGoal(goal.id)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{goal.title}</Text>
              <Text style={styles.cardDesc}>{goal.desc}</Text>
            </View>
            <View style={[styles.radioOuter, selectedGoal === goal.id && styles.radioOuterSelected]}>
              {selectedGoal === goal.id && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, !selectedGoal && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={!selectedGoal}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E22' },
  progressWrapper: { height: 1, backgroundColor: '#263047', width: '60%', 
    marginTop:50,
    marginLeft:50,
  },

  progressBar: { height: 6, backgroundColor: '#E53935' },
  stepText: { color: '#fff', alignSelf: 'flex-end', paddingRight: 16, marginTop: -7 ,
    marginLeft:40,
    
    marginRight:50,
  },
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
  cardDesc: { color: '#AAB7D0', fontSize: 12, marginTop: 4 },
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
