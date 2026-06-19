import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MessageBubble from '../components/MessageBubble';

export default function ChatScreen() {

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { text: 'Hello 👋', sender: 'other', time: '10:30 AM' },
    { text: 'Hi Tony', sender: 'me', time: '10:31 AM' },
  ]);

  const sendMessage = () => {
    if (message.trim() === '') return;

    setMessages([
      ...messages,
      {
        text: message,
        sender: 'me',
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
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
          <MessageBubble
            key={index}
            text={msg.text}
            sender={msg.sender}
            time={msg.time}
          />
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

