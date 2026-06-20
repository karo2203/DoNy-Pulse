import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import { router } from 'expo-router';

export default function OtpScreen() {

  const handleVerify = () => {
    router.push('/userprofile');
  };

  const [otp, setOtp] = useState('');

  const verifyOtp = () => {

    if (otp.length === 6) {
      router.push('/userprofile');
    } else {
      Alert.alert(
        'Invalid OTP',
        'Please enter a 6-digit OTP'
      );
    }

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Verify OTP
      </Text>

      <Text style={styles.subtitle}>
        Enter the 6-digit code
      </Text>

      <TextInput
        placeholder="Enter OTP"
        placeholderTextColor="#999"
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={verifyOtp}
      >
        <Text style={styles.buttonText}>
          Verify
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F2C',
    justifyContent: 'center',
    padding: 20
  },

  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center'
  },

  subtitle: {
    color: '#B57EDC',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 40
  },

  input: {
    height: 55,
    backgroundColor: '#141B4D',
    borderRadius: 15,
    paddingHorizontal: 15,
    color: '#fff',
    marginBottom: 20
  },

  button: {
    height: 55,
    backgroundColor: '#B57EDC',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center'
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  }
});