import BottomTabs from '../components/BottomTabs';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import StoryBubble from '../components/StoryBubble';
import ChatCard from '../components/ChatCard';



export default function HomeScreen() {
    return (
        <View style={styles.container}>

            <Text style={styles.heading}>
                Stories
            </Text>

            <View style={styles.storyContainer}>
                <StoryBubble name="My Story" />
                <StoryBubble name="Tony" />
                <StoryBubble name="John" />
            </View>

            <Text style={styles.heading}>
                Chats
            </Text>

            <ChatCard
                name="Tony"
                message="Hello 👋"
                time="10:30 AM"
                onPress={() => router.push('/chat')}
            />

            <ChatCard
                name="John"
                message="How are you?"
                time="09:15 AM"
                onPress={() => router.push('/chat')}
            />

            <BottomTabs />

        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F2C',
        padding: 20
    },

    heading: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15
    },

    storyContainer: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 30,
        color: '#fff'
    },

    chatCard: {
        backgroundColor: '#141B4D',
        padding: 15,
        borderRadius: 15
    },

    chatName: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 18
    },

    chatMessage: {
        color: '#aaa',
        marginTop: 5
    }
});

