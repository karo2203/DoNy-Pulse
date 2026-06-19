import { View, Text, StyleSheet } from 'react-native';

export default function MessageBubble({ text, sender, time }: any) {
    return (
        <View
            style={
                sender === 'me'
                    ? styles.sent
                    : styles.received
            }
        >
            <Text
                style={{
                    color: sender === 'me' ? '#fff' : '#000'
                }}
            >
                {text}
            </Text>

            <Text style={styles.time}>
                {time}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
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
        marginBottom: 10,
    },

    time: {
        fontSize: 10,
        marginTop: 5,
        opacity: 0.7,
    },
});