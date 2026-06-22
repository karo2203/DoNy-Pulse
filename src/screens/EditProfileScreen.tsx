import * as ImagePicker from "expo-image-picker";
import { router } from 'expo-router';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
    Image,
    StyleSheet, Text, TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { db } from '../firebase/firebaseConfig';

export default function EditProfileScreen() {

    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [bio, setBio] = useState('');
    const [image, setImage] = useState<string | null>(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const userId =
                localStorage.getItem('userId');

            if (!userId) return;

            const docRef =
                doc(db, 'users', userId);

            const docSnap =
                await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();

                setName(data.name || '');
                setUsername(data.username || '');
                setBio(data.bio || '');
            }

        } catch (error) {
            console.log(error);
        }
    };

    const pickImage = async () => {
        const result =
            await ImagePicker.launchImageLibraryAsync({
                mediaTypes:
                    ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const handleUpdate = async () => {
        try {
            const userId = localStorage.getItem("userId");

            if (!userId) return;

            await updateDoc(
                doc(db, "users", userId),
                {
                    name,
                    username,
                    bio,
                }
            );

            alert("Profile Updated");

            router.push("/home");

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Edit Profile
            </Text>

            <TouchableOpacity
                style={styles.avatarContainer}
                onPress={pickImage}
            >
                {image ? (
                    <Image
                        source={{ uri: image }}
                        style={styles.avatar}
                    />
                ) : (
                    <Text style={styles.avatarText}>
                        👤
                    </Text>
                )}

                <Text style={styles.changePhoto}>
                    Change Photo
                </Text>
            </TouchableOpacity>

            <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Name"
            />

            <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                placeholder="Username"
            />

            <TextInput
                style={styles.input}
                value={bio}
                onChangeText={setBio}
                placeholder="Bio"
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleUpdate}
            >
                <Text style={styles.buttonText}>
                    Save Profile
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
    },

    title: {
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
    },

    input: {
        backgroundColor: '#fff',
        width: '90%',
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
    },

    avatarContainer: {
        alignItems: "center",
        marginBottom: 25,
    },

    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
    },

    avatarText: {
        fontSize: 80,
    },

    changePhoto: {
        color: "#B57CFF",
        marginTop: 10,
        fontWeight: "bold",
    },

    button: {
        backgroundColor: "#B57CFF",
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
    },

    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});