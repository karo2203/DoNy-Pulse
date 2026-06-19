import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create Profile</Text>

            <View style={styles.avatar}>
                <Text style={{ fontSize: 40 }}>👤</Text>
            </View>

            <TextInput
                placeholder="Name"
                placeholderTextColor="#999"
                style={styles.input}
            />

            <TextInput
                placeholder="Username"
                placeholderTextColor="#999"
                style={styles.input}
            />

            <TextInput
                placeholder="Bio"
                placeholderTextColor="#999"
                style={styles.input}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push('/home')}
            >
                <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F2C',
        justifyContent: 'center',
        padding: 20
    },

    title: {
        color: '#fff',
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30
    },

    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#141B4D',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: 30
    },

    input: {
        height: 55,
        backgroundColor: '#141B4D',
        borderRadius: 15,
        paddingHorizontal: 15,
        color: '#fff',
        marginBottom: 15
    },

    button: {
        height: 55,
        backgroundColor: '#B57EDC',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },

    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold'
    }
});