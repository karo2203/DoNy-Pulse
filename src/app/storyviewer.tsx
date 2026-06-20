import StoryViewerScreen from '../screens/StoryViewerScreen';
import { useLocalSearchParams } from 'expo-router';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';

import { db } from '../firebase/firebaseConfig';


export default function StoryViewer() {
    const { userId, userName } = useLocalSearchParams();

    const [stories, setStories] = useState<any[]>([]);
    useEffect(() => {

        const q = query(
            collection(db, 'stories'),
            where('userId', '==', userId)
        );

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {

                const storyList = snapshot.docs.map(
                    (doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    })
                );

                setStories(storyList);
            }
        );

        return unsubscribe;

    }, []);
    return (
        <View>

            <Text>
                {userName}
            </Text>

            {stories.map((story) => (

                <Text key={story.id}>
                    {story.caption}
                </Text>

            ))}

        </View>
    );
}