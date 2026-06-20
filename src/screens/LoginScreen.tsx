
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {

    const [phoneNumber, setPhoneNumber] = useState('');


    const handleContinue = () => {
        if (phoneNumber.length !== 10) {
            alert('Please enter a valid 10 digit mobile number');
            return;
        }

        localStorage.setItem(
            'phone',
            phoneNumber
        );

        router.push('/otp');
    };

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Text style={styles.logo}>💜</Text>
            </View>

            <Text style={styles.title}>DoNy Pulse</Text>

            <Text style={styles.subtitle}>
                Feel Every Connection
            </Text>

            <TextInput
                placeholder="Phone Number"
                placeholderTextColor="#999"
                style={styles.input}
                keyboardType="number-pad"
                value={phoneNumber}
                maxLength={10}
                onChangeText={(text) =>
                    setPhoneNumber(
                        text.replace(/[^0-9]/g, '')
                    )
                }
            />


            <TouchableOpacity
                style={styles.button}
                onPress={handleContinue}
            >
                <Text style={styles.buttonText}>
                    Continue
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A0F2C',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    logo: {
        fontSize: 60,
    },

    title: {
        color: '#FFFFFF',
        fontSize: 36,
        fontWeight: 'bold',
    },

    subtitle: {
        color: '#B57EDC',
        fontSize: 18,
        marginBottom: 40,
        marginTop: 10,
    },

    input: {
        width: '100%',
        height: 55,
        backgroundColor: '#141B4D',
        borderRadius: 15,
        paddingHorizontal: 15,
        color: '#FFFFFF',
        marginBottom: 20,
    },

    button: {
        width: '100%',
        height: 55,
        backgroundColor: '#B57EDC',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
    },

    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },

    logoContainer: {
        width: 120,
        height: 120,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
});