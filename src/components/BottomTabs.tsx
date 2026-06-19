import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BottomTabs() {
  return (
    <View style={styles.container}>

      <TouchableOpacity>
        <Text style={styles.icon}>💬</Text>
        <Text style={styles.label}>Chats</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.icon}>📸</Text>
        <Text style={styles.label}>Stories</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.icon}>📞</Text>
        <Text style={styles.label}>Calls</Text>
      </TouchableOpacity>

      <TouchableOpacity>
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