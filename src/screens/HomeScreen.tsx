import { router } from 'expo-router';
import { collection, getDocs, onSnapshot, orderBy, query } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import BottomTabs from '../components/BottomTabs';
import ChatCard from '../components/ChatCard';
import StoryBubble from '../components/StoryBubble';
import { db } from '../firebase/firebaseConfig';
import { getContacts } from '../services/contactService';


export default function HomeScreen() {

    const [stories, setStories] = useState<any[]>([]);
    const [lastMessages, setLastMessages] = useState<any>({});
    const [users, setUsers] = useState<any[]>([]);

    const uniqueStories = stories.filter(
        (story, index, self) =>
            index ===
            self.findIndex(
                (s) => s.userId === story.userId
            )
    );

    useEffect(() => {
        loadContacts();
    }, []);

    const loadContacts = async () => {
        const contacts = await getContacts();

        console.log(contacts);
    };

    useEffect(() => {
        fetchConversations();
        fetchLastMessages();

        const q = query(
            collection(db, 'stories')
        );

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const now = new Date();

                const storyList = snapshot.docs
                    .map((doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    }))
                    .filter((story: any) => {
                        if (!story.expiresAt) return false;

                        return story.expiresAt.toDate() > now;
                    });

                setStories(storyList);
            }
        );

        return unsubscribe;
    }, []);

    const fetchLastMessages = async () => {
        try {
            const currentUserId =
                localStorage.getItem("userId");

            const snapshot = await getDocs(
                query(
                    collection(db, "messages"),
                    orderBy("timestamp", "desc")
                )
            );

            const latest: any = {};

            snapshot.docs.forEach((doc) => {
                const data = doc.data();

                let otherUserId = "";

                if (data.senderId === currentUserId) {
                    otherUserId = data.receiverId;
                } else if (
                    data.receiverId === currentUserId
                ) {
                    otherUserId = data.senderId;
                } else {
                    return;
                }

                if (!latest[otherUserId]) {
                    latest[otherUserId] = {
                        text: data.text,
                        time: data.timestamp?.toDate
                            ? data.timestamp
                                .toDate()
                                .toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })
                            : "",
                    };
                }
            });

            setLastMessages(latest);

        } catch (error) {
            console.log(error);
        }
    };

    const fetchConversations = async () => {
        try {
            const currentUserId =
                localStorage.getItem("userId");

            console.log("CURRENT USER:", currentUserId);

            const messagesSnapshot = await getDocs(
                query(
                    collection(db, "messages"),
                    orderBy("timestamp", "desc")
                )
            );

            const conversationIds = new Set<string>();

            messagesSnapshot.docs.forEach((doc) => {
                const data = doc.data();


                console.log(
                    "MESSAGE:",
                    data.senderId,
                    "->",
                    data.receiverId
                );


                if (
                    data.senderId === currentUserId &&
                    data.receiverId !== currentUserId
                ) {
                    conversationIds.add(data.receiverId);
                }

                if (
                    data.receiverId === currentUserId &&
                    data.senderId !== currentUserId
                ) {
                    conversationIds.add(data.senderId);
                }
            });

            const usersSnapshot = await getDocs(
                collection(db, "users")
            );

            const conversationUsers =
                usersSnapshot.docs
                    .filter((doc) =>
                        conversationIds.has(doc.id)
                    )
                    .map((doc) => {

                        const latestMessage =
                            messagesSnapshot.docs.find((msgDoc) => {

                                const msg = msgDoc.data();

                                return (
                                    (msg.senderId === currentUserId &&
                                        msg.receiverId === doc.id) ||

                                    (msg.receiverId === currentUserId &&
                                        msg.senderId === doc.id)
                                );
                            });

                        return {
                            id: doc.id,
                            ...doc.data(),
                            latestTimestamp:
                                latestMessage?.data()?.timestamp?.toMillis?.() || 0,
                        };
                    })
                    .sort(
                        (a: any, b: any) =>
                            b.latestTimestamp - a.latestTimestamp
                    );

            console.log("Conversation IDs:", [...conversationIds]);
            console.log("Current User:", currentUserId);

            setUsers(conversationUsers);

            console.log(
                "Conversation Users:",
                conversationUsers
            );

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={{
                paddingBottom: 100,
            }}
        >

            <View style={styles.header}>
                <Text style={styles.heading}>Stories</Text>

                <TouchableOpacity
                    onPress={() => router.push("/search")}
                >
                    <Text style={{ fontSize: 24 }}>
                        🔍
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.storyContainer}
            >

                <TouchableOpacity
                    onPress={() => router.push('/addstory')}
                >
                    <StoryBubble name="My Story" />
                </TouchableOpacity>

                {uniqueStories.map((story) => (
                    <TouchableOpacity
                        key={story.userId}
                        onPress={() =>
                            router.push({
                                pathname: '/storyviewer',
                                params: {
                                    userId: story.userId,
                                    userName: story.userName,
                                },
                            })
                        }
                    >
                        <StoryBubble
                            name={story.userName}
                        />
                    </TouchableOpacity>
                ))}

            </ScrollView>

            <Text style={styles.heading}>
                Chats
            </Text>

            {
                users.map((user) => (
                    <ChatCard
                        key={user.id}
                        name={user.name}
                        message={lastMessages[user.id]?.text ||
                            user.bio}
                        time={
                            lastMessages[user.id]?.time ||
                            ''
                        }
                        onPress={() =>
                            router.push({
                                pathname: '/chat',
                                params: {
                                    userId: user.id,
                                    userName: user.name,
                                },
                            })

                        }
                    />
                ))
            }

            <BottomTabs />

        </ScrollView >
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
        marginTop: 5,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
    },
});

