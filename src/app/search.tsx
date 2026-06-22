import { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { router } from "expo-router";
import {
    collection,
    getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export default function SearchScreen() {
    const [search, setSearch] = useState("");
    const [users, setUsers] = useState<any[]>([]);
    const filteredUsers = users.filter((user) =>
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.username?.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const snapshot = await getDocs(
                collection(db, "users")
            );

            const userList = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setUsers(userList);

            console.log("Users:", userList);
        } catch (error) {
            console.log("Error:", error);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Search Users</Text>

            <TextInput
                placeholder="Search by name or username"
                placeholderTextColor="#999"
                value={search}
                onChangeText={setSearch}
                style={styles.input}
            />

            <FlatList
                data={filteredUsers}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.userCard}
                        onPress={() =>
                            router.push({
                                pathname: "/chat",
                                params: {
                                    userId: item.id,
                                    userName: item.name,
                                },
                            })
                        }
                    >
                        <Text style={styles.name}>
                            {item.name}
                        </Text>

                        <Text style={styles.username}>
                            @{item.username}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0A0F2C",
        padding: 20,
    },

    title: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },

    input: {
        backgroundColor: "#1B225A",
        borderRadius: 12,
        padding: 15,
        color: "#fff",
        borderWidth: 1,
        borderColor: "#B57CFF",
    },

    userCard: {
        backgroundColor: "#1B225A",
        padding: 15,
        borderRadius: 12,
        marginTop: 12,
    },

    name: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },

    username: {
        color: "#B57CFF",
        marginTop: 4,
    },
});