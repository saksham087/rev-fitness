
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function EquipmentSelection() {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState([]);

  const equipmentList = [
    'Full Gym',
    'Pull-up Bar',
    'Yoga mat',
    'Barbells',
    'Dumbbells',
    'Kettlebells',
    'Machines',
    'I have no equipment',
  ];

  const toggleSelection = (item) => {
    if (selectedItems.includes(item)) {
      setSelectedItems(selectedItems.filter(i => i !== item));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const handleNext = () => {
    if (selectedItems.length === 0) return;
    router.push({
      pathname: '/fitness-level',
      params: { equipment: JSON.stringify(selectedItems) }
    });
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressWrapper}>
        <View style={[styles.progressBar, { width: `${(6 / 10) * 100}%` }]} />
      </View>
      <Text style={styles.stepText}>6/10</Text>

      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.question}>Do You Have Equipment?</Text>
        <Text style={styles.subText}>Reach your at home or at the Gym</Text>

        {equipmentList.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, selectedItems.includes(item) && styles.cardSelected]}
            onPress={() => toggleSelection(item)}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item}</Text>
            </View>
            <View style={[styles.radioOuter, selectedItems.includes(item) && styles.radioOuterSelected]}>
              {selectedItems.includes(item) && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.nextBtn, selectedItems.length === 0 && { opacity: 0.6 }]}
          onPress={handleNext}
          disabled={selectedItems.length === 0}
        >
          <Text style={styles.nextBtnText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0A0E22',
  },
  progressWrapper: { 
    height: 4, 
    backgroundColor: '#263047', 
    width: '70%', 
    marginTop: 50, 
    marginLeft: 50,
  },
  progressBar: { 
    height: 4, 
    backgroundColor: '#E53935', 
    marginBottom: 40, 
  },
  stepText: { 
    color: '#fff', 
    alignSelf: 'flex-end', 
    paddingRight: 16, 
    marginTop: -10,
    marginBottom: 30, 
  },
  question: { 
    color: '#fff', 
    fontSize: 20, 
    fontWeight: '700', 
    marginTop: 16 
  },
  subText: { 
    color: '#AAB7D0', 
    fontSize: 14, 
    marginBottom: 16 
  },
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
  cardTitle: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700' 
  },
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
  radioOuterSelected: { 
    borderColor: '#E53935' 
  },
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
  nextBtnText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700' 
  },
});
