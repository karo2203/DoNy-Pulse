import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';

export default function BottomTabs() {
  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => router.push('/home')}>
        <Text style={styles.icon}>💬</Text>
        <Text style={styles.label}>Chats</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/stories')}>
        <Text style={styles.icon}>📸</Text>
        <Text style={styles.label}>Stories</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/calls')}>
        <Text style={styles.icon}>📞</Text>
        <Text style={styles.label}>Calls</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/userprofile')}>
        <Text style={styles.icon}>👤</Text>
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 80,
    backgroundColor: '#141B4D',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  icon: {
    fontSize: 22,
    textAlign: 'center',
  },

  label: {
    color: '#fff',
    marginTop: 4,
    fontSize: 12,
    textAlign: 'center',
  },
});