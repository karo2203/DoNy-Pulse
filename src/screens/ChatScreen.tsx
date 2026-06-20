import { useLocalSearchParams } from 'expo-router';
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, } from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import MessageBubble from '../components/MessageBubble';


import { db } from '../firebase/firebaseConfig';

export default function ChatScreen() {

  const scrollViewRef = useRef<ScrollView>(null);

  const { userId, userName } = useLocalSearchParams();

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);

  const currentUserId =
    localStorage.getItem('userId');

  console.log('CURRENT USER ID:', currentUserId);

  useEffect(() => {
    const q = query(
      collection(db, 'messages'),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedMessages = snapshot.docs
        .filter((doc) => {
          const data = doc.data();

          return (
            (data.senderId === currentUserId &&
              data.receiverId === userId) ||

            (data.senderId === userId &&
              data.receiverId === currentUserId)
          );
        })
        .map((doc) => {
          const data = doc.data();

          return {
            text: data.text,
            sender:
              data.senderId === currentUserId
                ? 'me'
                : 'other',
            time: data.timestamp?.toDate
              ? data.timestamp.toDate().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              })
              : '',
          };
        });

      setMessages(loadedMessages);
    });

    return () => unsubscribe();
  }, [userId, currentUserId]);

  const sendMessage = async () => {
    if (message.trim() === '') return;

    try {
      const currentUserId =
        localStorage.getItem('userId');

      await addDoc(collection(db, 'messages'), {
        senderId: currentUserId,
        receiverId: userId,
        text: message,
        timestamp: serverTimestamp(),
      });

      setMessage('');

      console.log('Message Saved');
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.name}>
          {userName}
        </Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.messages}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({
            animated: true,
          })
        }
      >
        {messages.map((msg, index) => (
          <MessageBubble
            key={index}
            text={msg.text}
            sender={msg.sender}
            time={msg.time}
          />
        ))}
      </ScrollView>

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

