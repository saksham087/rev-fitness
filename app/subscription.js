import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Subscription() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('6months');

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      
      <Image 
        source={require('../assets/images/subscription1.png')} 
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      
      
      <LinearGradient
        colors={['transparent', '#0A0E22']}
        style={styles.gradientOverlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      
             {/* Content Overlay */}
       <View style={styles.contentOverlay}>
         
         {/* REV-FIT-LOGO */}
         <View style={styles.logoContainer}>
           <Image 
             source={require('../assets/images/REV-LOGO-FIT.png')} 
             style={styles.logoImage}
             resizeMode="contain"
           />
         </View>

         
        <Text style={styles.title}>Workout That's a Get Better As You Do</Text>
        <Text style={styles.subtitle}>Reach your at home or at the Gym with</Text>

        
        <View style={styles.plansContainer}>
          
          <TouchableOpacity 
            style={[
              styles.planCard,
              selectedPlan === '1month' && styles.selectedPlan
            ]}
            onPress={() => handlePlanSelect('1month')}
          >
            <View style={styles.planLeft}>
              <View style={[
                styles.radioButton,
                selectedPlan === '1month' && styles.selectedRadio
              ]}>
                {selectedPlan === '1month' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planText}>
                <Text style={styles.planDuration}>1 Months</Text>
                <Text style={styles.planDescription}>pay Once Cancel Any Time</Text>
              </View>
            </View>
            <Text style={styles.planPrice}>$ 14.99</Text>
          </TouchableOpacity>

         
          <TouchableOpacity 
            style={[
              styles.planCard,
              selectedPlan === '6months' && styles.selectedPlan
            ]}
            onPress={() => handlePlanSelect('6months')}
          >
            <View style={styles.planLeft}>
              <View style={[
                styles.radioButton,
                selectedPlan === '6months' && styles.selectedRadio
              ]}>
                {selectedPlan === '6months' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planText}>
                <Text style={styles.planDuration}>6 Months</Text>
                <Text style={styles.planDescription}>pay Once Cancel Any Time</Text>
              </View>
            </View>
            <Text style={styles.planPrice}>$ 84.99</Text>
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={[
              styles.planCard,
              selectedPlan === '12months' && styles.selectedPlan
            ]}
            onPress={() => handlePlanSelect('12months')}
          >
            <View style={styles.planLeft}>
              <View style={[
                styles.radioButton,
                selectedPlan === '12months' && styles.selectedRadio
              ]}>
                {selectedPlan === '12months' && <View style={styles.radioInner} />}
              </View>
              <View style={styles.planText}>
                <Text style={styles.planDuration}>12 Months</Text>
                <Text style={styles.planDescription}>pay Once Cancel Any Time</Text>
              </View>
            </View>
            <Text style={styles.planPrice}>$ 149.99</Text>
          </TouchableOpacity>
        </View>

        {/* Subscribe Button */}
        <TouchableOpacity 
          style={styles.subscribeButton}
          onPress={() => router.push('/payment-methods')}
        >
          <Text style={styles.subscribeButtonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
    position: 'relative',
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '45%',
    top: 0,
    left: 0,
  },
  gradientOverlay: {
    position: 'absolute',
    width: '100%',
    height: 100,
    top: '34%',
    left: 0,
  },
  contentOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 300,
    paddingBottom: 40,
  },
  logoContainer: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  logoImage: {
    width: 80,
    height: 40,
  },
  

  title: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 13,
    color: '#C4C4C4',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 18,
  },
  plansContainer: {
    marginBottom: 25,
  },
  planCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 32,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedPlan: {
    borderColor: '#E53935',
    backgroundColor: 'rgba(229, 57, 53, 0.1)',
  },
  planLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#fff',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: '#E53935',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53935',
  },
  planText: {
    flex: 1,
  },
  planDuration: {
    fontSize: 15,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  planDescription: {
    fontSize: 11,
    color: '#C4C4C4',
  },
  planPrice: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
  subscribeButton: {
    backgroundColor: '#E53935',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 10,
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 