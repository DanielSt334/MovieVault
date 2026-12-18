import { View, Text, TouchableOpacity, StyleSheet, StatusBar, Alert, ScrollView } from 'react-native';

import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        Alert.alert(
            'Log Out',
            'Are you sure you want to log out?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Log Out',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await logout();
                        } catch (error) {
                            Alert.alert(
                                'Error',
                                'Could not log out. Please try again.'
                            );
                        }
                    },
                },
            ]
        );
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <StatusBar barStyle="light-content" />

            <Text style={styles.heading}>My Profile</Text>
            <Text style={styles.subtitle}>
                Your MovieVault account
            </Text>

            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                        {user?.username?.charAt(0).toUpperCase() || '?'}
                    </Text>
                </View>

                <Text style={styles.username}>
                    {user?.username || 'User'}
                </Text>

                <Text style={styles.email}>
                    {user?.email || 'No email available'}
                </Text>

                <View style={styles.memberBadge}>
                    <Text style={styles.memberText}>
                        MOVIEVAULT MEMBER
                    </Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>ACCOUNT INFORMATION</Text>

            <View style={styles.infoCard}>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Username</Text>
                    <Text style={styles.infoValue}>
                        {user?.username || 'N/A'}
                    </Text>
                </View>

                <View style={styles.separator} />

                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>
                        {user?.email || 'N/A'}
                    </Text>
                </View>
            </View>

            <View style={styles.bottomSection}>
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    activeOpacity={0.8}
                >
                    <Text style={styles.logoutText}>LOG OUT</Text>
                </TouchableOpacity>

                <Text style={styles.footer}>
                    MovieVault · Discover your next favorite
                </Text>
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101014',
        paddingHorizontal: 20,
        paddingTop: 65,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#888888',
        fontSize: 14,
        marginTop: 8,
        marginBottom: 35,
    },
    profileCard: {
        backgroundColor: '#1C1C23',
        borderRadius: 16,
        padding: 25,
        alignItems: 'center',
    },
    avatar: {
        width: 85,
        height: 85,
        borderRadius: 43,
        backgroundColor: '#F5A623',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    avatarText: {
        color: '#101014',
        fontSize: 34,
        fontWeight: 'bold',
    },
    username: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    email: {
        color: '#888888',
        fontSize: 14,
        marginTop: 6,
    },
     memberText: {
        color: '#F5A623',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginTop: 10,
    },
    sectionTitle: {
        color: '#888888',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 12,
        marginTop: 12,
    },
    infoCard: {
        backgroundColor: '#1C1C23',
        borderRadius: 14,
        paddingHorizontal: 17,
        marginBottom: 28,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 17,
    },
    infoLabel: {
        color: '#888888',
        fontSize: 14,
    },
    infoValue: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        maxWidth: '60%',
    },
    separator: {
        height: 1,
        backgroundColor: '#303039',
    },
    logoutButton: {
        height: 53,
        backgroundColor: '#25252B',
        borderWidth: 1,
        borderColor: '#E05252',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        
    },
    logoutText: {
        color: '#E05252',
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    bottomSection: {
        marginTop: 'auto',
        paddingTop: 135,
    },
    footer: {
        color: '#666666',
        fontSize: 11,
        textAlign: 'center',
        marginTop: 25,
    },
});