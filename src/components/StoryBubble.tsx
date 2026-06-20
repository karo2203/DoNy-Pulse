import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type StoryBubbleProps = {
  name: string;
};

export default function StoryBubble({
  name,
}: StoryBubbleProps) {
  return (
    <View style={styles.container}>
      <View style={styles.circle}>
        <Text style={styles.icon}>👤</Text>
      </View>

      <Text style={styles.name}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginRight: 15,
  },

  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: '#B57EDC',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141B4D',
  },

  icon: {
    fontSize: 30,
  },

  name: {
    color: '#fff',
    marginTop: 5,
    fontSize: 12,
  },
});