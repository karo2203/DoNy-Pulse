import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ChatScreen() {

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { text: 'Hello 👋', sender: 'other' },
    { text: 'Hi Tony', sender: 'me' },
  ]);

  const sendMessage = () => {
    if (message.trim() === '') return;

    setMessages([
      ...messages,
      {
        text: message,
        sender: 'me',
      },
    ]);

    setMessage('');
  };
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.name}>Tony</Text>
      </View>

      <View style={styles.messages}>

        {messages.map((msg, index) => (

          <View
            key={index}
            style={
              msg.sender === 'me'
                ? styles.sent
                : styles.received
            }
          >

            <Text
              style={
                msg.sender === 'me'
                  ? { color: '#fff' }
                  : { color: '#000' }
              }
            >
              {msg.text}
            </Text>

          </View>

        ))}

      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Type a message..."
          placeholderTextColor="#999"
          value={message}
          onChangeText={setMessage}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.sendButton}
          onPress={sendMessage}
        >
          <Text>➤</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F2C',
  },

  header: {
    padding: 20,
    backgroundColor: '#141B4D',
  },

  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  messages: {
    flex: 1,
    padding: 15,
  },

  received: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },

  sent: {
    backgroundColor: '#B57EDC',
    padding: 12,
    borderRadius: 15,
    alignSelf: 'flex-end',
  },

  inputContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#141B4D',
  },

  input: {
    flex: 1,
    backgroundColor: '#0A0F2C',
    borderRadius: 20,
    paddingHorizontal: 15,
    color: '#fff',
  },

  sendButton: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

