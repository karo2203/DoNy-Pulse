import { router } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import StoryBubble from '../components/StoryBubble';
import { useEffect, useState } from 'react';

import {
  collection,
  onSnapshot,
  query,
} from 'firebase/firestore';

import { db } from '../firebase/firebaseConfig';

export default function StoriesScreen() {

  const [stories, setStories] = useState<any[]>([]);
  useEffect(() => {
    const q = query(
      collection(db, 'stories')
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
      <TouchableOpacity
        onPress={() => router.push('/addstory')}
      >
        <StoryBubble
          name="My Story"
        />
      </TouchableOpacity>

      <Text>Stories Screen</Text>
    </View>
  );
}