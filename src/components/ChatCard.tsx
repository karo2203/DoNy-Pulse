import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ChatCard({
  name,
  message,
  time,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>👤</Text>
      </View>

      <View style={styles.middle}>
        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.message}>
          {message}
        </Text>
      </View>

      <Text style={styles.time}>
        {time}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141B4D',
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#B57EDC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 22,
  },

  middle: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  message: {
    color: '#aaa',
    marginTop: 4,
  },

  time: {
    color: '#aaa',
    fontSize: 12,
  },
});