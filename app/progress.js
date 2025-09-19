import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    Image,
    Modal,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function Progress() {
  const router = useRouter();
  console.log('Progress screen loaded');
  const [stepCountModalVisible, setStepCountModalVisible] = useState(false);
  const [heartRateModalVisible, setHeartRateModalVisible] = useState(false);
  const [sleepModalVisible, setSleepModalVisible] = useState(false);
  const [caloriesModalVisible, setCaloriesModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={true} />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
       
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/progress-header.png')}
            style={styles.headerImage}
            resizeMode="contain"
          />
          <TouchableOpacity 
            style={styles.notificationIcon}
            onPress={() => {
              console.log('Notification icon pressed');
              router.push('/notification');
            }}
          >
            <View style={styles.notificationButton}>
              
            </View>
          </TouchableOpacity>
        </View>

        
        <Image
          source={require('../assets/images/progress1.png')}
          style={styles.progressImage1}
          resizeMode="contain"
        />

        
        <TouchableOpacity
          onPress={() => {
            setStepCountModalVisible(true);
          }}
        >
          <Image
            source={require('../assets/images/step-count.png')}
            style={styles.stepcountImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            console.log('Heart rate image pressed');
            setHeartRateModalVisible(true);
          }}
        >
          <Image
            source={require('../assets/images/heart-rate.png')}
            style={styles.heartrateImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        
        <TouchableOpacity
          onPress={() => {
            setSleepModalVisible(true);
          }}
        >
          <Image
            source={require('../assets/images/sleep.png')}
            style={styles.sleepImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setCaloriesModalVisible(true);
          }}
        >
          <Image
            source={require('../assets/images/calories.png')}
            style={styles.caloriesImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

       
        <Image
          source={require('../assets/images/progress4.png')}
          style={styles.progressImage4}
          resizeMode="contain"
        />

        
        <View style={styles.image5Container}>
          <Image
            source={require('../assets/images/progress5.png')}
            style={styles.progressImage5}
            resizeMode="contain"
          />
          
         
          <View style={styles.bottomNavigation}>
          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Home button pressed');
              router.push('/mainscreen1');
            }}
          >
            <Image 
              source={require('../assets/images/home.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => {
              console.log('Video button pressed');
              router.push('/');
            }}
          >
            <Image 
              source={require('../assets/images/video.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          
<TouchableOpacity 
  style={styles.navButton}
  onPress={() => {
    console.log('Grid button pressed');
    
  }}
>
  <Image 
    source={require('../assets/images/grid.png')} 
    style={styles.navIcon}
    resizeMode="contain"
  />
</TouchableOpacity>



                    
           <TouchableOpacity 
             style={styles.navButton}
             onPress={() => {
               console.log('Share button pressed');
               router.push('/community');
             }}
           >
            <Image 
              source={require('../assets/images/share.png')} 
              style={styles.navIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>

                     
           <TouchableOpacity 
             style={styles.navButton}
             onPress={() => {
               console.log('Profile button pressed');
               router.push('/profile');
             }}
           >
            <Image 
              source={require('../assets/images/profile.png')} 
              style={styles.navIcon}
              resizeMode="contain"
                         />
           </TouchableOpacity>
         </View>
               </View>
        </ScrollView>

        
        <Modal
          visible={stepCountModalVisible}
          transparent={true}
          animationType="none"
          onRequestClose={() => {
            setStepCountModalVisible(false);
          }}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={() => {
                setStepCountModalVisible(false);
              }}
            />
            <View style={styles.modalContent}>
              <Image
                source={require('../assets/images/stepcount-pop.png')}
                style={styles.stepCountImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </Modal>

        
        <Modal
          visible={heartRateModalVisible}
          transparent={true}
          animationType="none"
          onRequestClose={() => {
            setHeartRateModalVisible(false);
          }}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={() => {
                setHeartRateModalVisible(false);
              }}
            />
            <View style={styles.modalContent}>
              <Image
                source={require('../assets/images/heart-rate-pop.png')}
                style={styles.stepCountImage}
                resizeMode="contain"
                onError={(error) => console.log('Heart rate pop image error:', error)}
              />
            </View>
          </View>
        </Modal>

        
        <Modal
          visible={sleepModalVisible}
          transparent={true}
          animationType="none"
          onRequestClose={() => {
            setSleepModalVisible(false);
          }}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={() => {
                setSleepModalVisible(false);
              }}
            />
            <View style={styles.modalContent}>
              <Image
                source={require('../assets/images/sleep-pop.png')}
                style={styles.stepCountImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </Modal>

        {/* Calories Modal */}
        <Modal
          visible={caloriesModalVisible}
          transparent={true}
          animationType="none"
          onRequestClose={() => {
            setCaloriesModalVisible(false);
          }}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={styles.modalBackground}
              onPress={() => {
                setCaloriesModalVisible(false);
              }}
            />
            <View style={styles.modalContent}>
              <Image
                source={require('../assets/images/calories-pop.png')}
                style={styles.stepCountImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  headerContainer: {
    position: 'relative',
    width: width * 0.95,
  },
  headerImage: {
    width: width * 0.95,
    height: height * 0.1,
    marginBottom: 5,
  },
  notificationIcon: {
    position: 'absolute',
    top: 10,
    right: 20,
    zIndex: 1,
  },
  notificationButton: {
    width: 30,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressImage1: {
    width: width * 0.95,
    height: height * 0.18,
    marginVertical: 3,
  },
  stepcountImage: {
    width: width * 0.8,
    height: height * 0.16,
    marginVertical: 3,
    marginRight: 190,

  },
  heartrateImage:{
    width: width * 0.8,
    height: height * 0.16,
    marginVertical: 3,
    marginLeft: 190,
    alignSelf: 'flex-end',
    marginTop: -135,
  },
  sleepImage: {
    width: width * 0.8,
    height: height * 0.16,
    marginVertical: 3,
    marginRight: 190,
    marginTop: 20,
    marginBottom: -50,
    
  },
  caloriesImage: {
    width: width * 0.8,
    height: height * 0.16,
    marginVertical: 3,
    alignSelf: 'flex-end',
    marginLeft: 190,
    marginTop: -85,
    marginBottom: -50,
  },
  progressImage4: {
    width: width * 0.54,
    height: height * 0.18,
    marginVertical: 3,
    marginBottom: -60,
  },
  image5Container: {
    position: 'relative',
    width: width * 0.95,
  },
  progressImage5: {
    width: width * 0.95,
    height: height * 0.28,
    marginVertical: 3,
  },
  bottomNavigation: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: width,
    height: height * 0.1,
    backgroundColor: 'rgba(10, 14, 34, 0.95)', 
    borderTopWidth: 1,
    borderTopColor: 'rgba(3, 0, 13, 0.1)',
    marginBottom: -40,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  navIcon: {
    width: 40,
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalBackground: {
    flex: 1,
  },
  modalContent: {
    backgroundColor: '#0A0E22',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: height * 0.5,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCountImage: {
    width: width * 0.99,
    height: height * 0.6,
  },
}); 