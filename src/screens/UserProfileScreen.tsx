import { router } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { db } from '../firebase/firebaseConfig';

export default function UserProfileScreen() {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');

  const handleContinue = async () => {
    if (!name || !username || !bio) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    try {

      const phone = localStorage.getItem('phone');

      if (!phone) {
        Alert.alert(
          'Error',
          'Phone number not found'
        );
        return;
      }

      const docRef = await addDoc(collection(db, 'users'), {
        phone,
        name,
        username,
        bio,
        createdAt: serverTimestamp(),
      });

      localStorage.setItem(
        'userId',
        docRef.id
      );

      localStorage.setItem(
        'userName',
        name
      );

      console.log(
        'SAVED USER:',
        docRef.id
      );

      Alert.alert('Success', 'Profile saved successfully!');
      router.push('/home');
    } catch (error) {
      console.log('FIREBASE ERROR:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CREATE PROFILE</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Bio"
        value={bio}
        onChangeText={setBio}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleContinue}
      >

        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#050B3D',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#B57CFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});