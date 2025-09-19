import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function PaymentMethods() {
  const router = useRouter();
  const [selectedPayment, setSelectedPayment] = useState('visa');

  const handlePaymentSelect = (paymentType) => {
    setSelectedPayment(paymentType);
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      
      <Image 
        source={require('../assets/images/payment-bg.png')} 
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      
      
      <LinearGradient
        colors={['transparent', '#0A0E22']}
        style={styles.gradientOverlay}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      
      
      <View style={styles.contentOverlay}>
        
       
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Payment Methods</Text>
          <View style={styles.placeholder} />
        </View>

                 
         <View style={styles.paymentContainer}>
                       <TouchableOpacity 
              style={styles.paymentItem}
              onPress={() => handlePaymentSelect('visa')}
              activeOpacity={0.8}
            >
              <Image 
                source={require('../assets/images/Visa-pay.png')} 
                style={styles.paymentImage}
                resizeMode="contain"
              />
            </TouchableOpacity>

                       <TouchableOpacity 
              style={styles.paymentItem}
              onPress={() => handlePaymentSelect('mastercard')}
              activeOpacity={0.8}
            >
              <Image 
                source={require('../assets/images/Master-pay.png')} 
                style={styles.paymentImage}
                resizeMode="contain"
              />
            </TouchableOpacity>

                       <TouchableOpacity 
              style={styles.paymentItem}
              onPress={() => handlePaymentSelect('paypal')}
              activeOpacity={0.8}
            >
              <Image 
                source={require('../assets/images/Paypal-Pay.png')} 
                style={styles.paymentImage}
                resizeMode="contain"
              />
            </TouchableOpacity>

                       <TouchableOpacity 
              style={styles.paymentItem}
              onPress={() => handlePaymentSelect('new')}
              activeOpacity={0.8}
            >
              <Image 
                source={require('../assets/images/new-card.png')} 
                style={styles.paymentImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
         </View>

        
        <View style={styles.amountSection}>
          <Text style={styles.amountText}>Amount To Pay $84.99</Text>
        </View>

        <TouchableOpacity 
          style={styles.proceedButton}
          onPress={() => {
            console.log('Proceeding to add card');
            router.push('/add-card');
          }}
        >
          <Text style={styles.proceedButtonText}>Proceed To Pay</Text>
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
    height: 80,
    top: '36%',
    left: 0,
  },
  contentOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 200,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 200,
    marginTop: -100,  
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -70,
  },
  headerTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: -70,
  },
  placeholder: {
    width: 40,
  },
  paymentContainer: {
    alignItems: 'center',
    marginBottom: 120,
  },
  paymentItem: {
    width: '100%',
    height: 70,
    marginBottom: 5,
  
   
    position: 'relative',
  },
  paymentImage: {
    width: '100%',
    height: '100%',
  },

  amountSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  amountText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  proceedButton: {
    backgroundColor: '#E53935',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
  },
  proceedButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 