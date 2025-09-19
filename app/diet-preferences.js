
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function DietPreferences() {
  const router = useRouter();
  const [selectedDiet, setSelectedDiet] = useState('');

  const dietOptions = [
    { title: 'No Restrictions', description: 'I eat everything – meat, dairy, grains, etc.' },
    { title: 'Vegetarian', description: 'I don’t eat meat, but I consume dairy and eggs.' },
    { title: 'Vegan', description: 'I avoid all animal products (meat, dairy, eggs).' },
    { title: 'Pescatarian', description: 'I eat fish but avoid other meats.' },
    { title: 'High-Protein / Fitness Focused', description: 'I prioritize protein-rich meals for muscle building.' },
    { title: 'Low-Carb / Keto', description: 'I follow a low-carb or ketogenic diet plan.' },
    { title: 'High-Carb / Endurance Focused', description: 'I prefer carb-heavy meals for performance.' },
    { title: 'Intermittent Fasting', description: 'I follow time-restricted eating, e.g., 16:8 fasting.' },
    { title: 'Not Sure / Still Exploring', description: 'I haven’t decided or follow no specific pattern.' },
  ];

  const handleNext = () => {
    if (!selectedDiet) return;
    router.push({
      pathname: '/next-screen', 
      pathname: '/muscle-focus',
      params: { diet: selectedDiet }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(9 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>9/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>Tell us about What You Eat?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {dietOptions.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, selectedDiet === item.title && styles.cardSelected]}
            onPress={() => setSelectedDiet(item.title)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription}>{item.description}</Text>
            </View>
            <View style={[styles.radioOuter, selectedDiet === item.title && styles.radioOuterSelected]}>
              {selectedDiet === item.title && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, !selectedDiet && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={!selectedDiet}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E22' },
  progressWrapper: { height: 4, backgroundColor: '#263047', width: '70%' , marginTop:50, marginLeft:30,},
  progressBar: { height: 4, backgroundColor: '#E53935' },
  stepText: { color: '#fff', alignSelf: 'flex-end', paddingRight: 16, marginTop: 4 , marginTop:-15,},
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
