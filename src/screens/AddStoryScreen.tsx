import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

import {
    addDoc,
    collection,
    serverTimestamp,
} from 'firebase/firestore';

import { db } from '../firebase/firebaseConfig';

export default function AddStoryScreen() {

    const [caption, setCaption] = useState('');

    const handlePostStory = async () => {
        try {
            const userId = localStorage.getItem('userId');
            const userName = localStorage.getItem('userName');

            const expiry = new Date(
                Date.now() + 24 * 60 * 60 * 1000
            );

            await addDoc(
                collection(db, 'stories'),
                {
                    userId,
                    userName,
                    caption,
                    mediaUrl: '',
                    privacy: 'everyone',
                    viewers: [],
                    mentions: [],
                    createdAt: serverTimestamp(),
                    expiresAt: expiry,
                }
            );

            console.log('Story Posted Successfully');

            setCaption('');

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                Add Story
            </Text>

            <TextInput
                placeholder="Write your story..."
                value={caption}
                onChangeText={setCaption}
                style={styles.input}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handlePostStory}
            >
                <Text style={styles.buttonText}>
                    Post Story
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F2C',
        padding: 20
    },
    title: {
        color: 'white',
        fontSize: 24,
        marginBottom: 20
    },
    input: {
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 15
    },
    button: {
        backgroundColor: '#8B5CF6',
        padding: 15,
        borderRadius: 10,
        marginTop: 20
    },
    buttonText: {
        color: 'white',
        textAlign: 'center'
    }
});