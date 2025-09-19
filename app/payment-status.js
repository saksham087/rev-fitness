import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function PaymentStatus() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      
      <Image 
        source={require('../assets/images/payment-com.png')} 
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
          <Text style={styles.headerTitle}>Payment Status</Text>
          <TouchableOpacity style={styles.shareButton}>
            <Ionicons name="share-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        
        <View style={styles.successSection}>
          <View style={styles.checkmarkContainer}>
            <Image 
              source={require('../assets/images/done.png')} 
              style={styles.checkmarkImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.successText}>Payment Successful</Text>
          <Text style={styles.amountText}>Successfully Paid $84.99</Text>
        </View>

        
        <View style={styles.transactionContainer}>
          <Image 
            source={require('../assets/images/TransactionID.png')} 
            style={styles.transactionImage}
            resizeMode="contain"
          />
        </View>

        
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.downloadButton}>
            <Text style={styles.downloadButtonText}>Download The Receipt</Text>
          </TouchableOpacity>
          
                     <TouchableOpacity 
             style={styles.startPlanButton}
             onPress={() => {
               console.log('Start your plan button pressed');
               router.push('/mainscreen1');
             }}
           >
             <Text style={styles.startPlanButtonText}>Start your Plan</Text>
           </TouchableOpacity>
        </View>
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
    height: '50%',
    top: 0,
    left: 0,
  },
  gradientOverlay: {
    position: 'absolute',
    width: '100%',
    height: 90,
    top: '40%',
    left: 0,
  },
  contentOverlay: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  checkmarkContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#06182E',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 90,
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#06182E',
  },
  checkmarkImage: {
    width: 40,
    height: 40,
    
  },
  successText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  amountText: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.8,
  },
  transactionContainer: {
    flex: 1,
    marginBottom: 20,
    marginTop: 28,
    borderWidth: 2,
    borderColor: '#06182E',
    borderRadius: 10,
    padding: 10,
  },
  transactionImage: {
    width: '100%',
    height: 200,
  },
  buttonContainer: {
    gap: 15,
  },
  downloadButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  startPlanButton: {
    backgroundColor: '#E53935',
    paddingVertical: 18,
    borderRadius: 25,
    alignItems: 'center',
  },
  startPlanButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 