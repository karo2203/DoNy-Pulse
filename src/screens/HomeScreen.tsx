import BottomTabs from '../components/BottomTabs';
import { View, Text, StyleSheet } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Stories
      </Text>

      <View style={styles.storyContainer}>
        <Text>⭕ My Story</Text>
        <Text>⭕ Tony</Text>
        <Text>⭕ John</Text>
      </View>

      <Text style={styles.heading}>
        Chats
      </Text>

      <View style={styles.chatCard}>
        <Text style={styles.chatName}>Tony</Text>
        <Text style={styles.chatMessage}>
          Hello 👋
        </Text>
      </View>

      <BottomTabs />

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#0A0F2C',
    padding:20
  },

  heading:{
    color:'#fff',
    fontSize:24,
    fontWeight:'bold',
    marginBottom:15
  },

  storyContainer:{
    flexDirection:'row',
    gap:15,
    marginBottom:30,
    color:'#fff'
  },

  chatCard:{
    backgroundColor:'#141B4D',
    padding:15,
    borderRadius:15
  },

  chatName:{
    color:'#fff',
    fontWeight:'bold',
    fontSize:18
  },

  chatMessage:{
    color:'#aaa',
    marginTop:5
  }
});

