import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileScreen from '../screens/profile/ProfileScreen';
import FavoritesScreen from '../screens/favorites/FavoritesScreen';
import HomeScreen from '../screens/home/HomeScreen';
import WatchlistScreen from '../screens/watchlist/WatchlistScreen';

const Tab = createBottomTabNavigator();

function PlaceholderScreen({ title }) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>Coming soon</Text>
        </View>
    );
}

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarActiveTintColor: '#F5A623',
                tabBarInactiveTintColor: '#888888',
                tabBarLabelStyle: styles.tabLabel,
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{ 
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />

            <Tab.Screen
                name="Watchlist"
                component={WatchlistScreen}
                options={{ 
                    tabBarLabel: 'Watchlist',
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'bookmark': 'bookmark-outline'}
                            size={size}
                            color={color}
                        />
                    ),
                }}
            >
            </Tab.Screen>

            <Tab.Screen
                name="Favorites"
                component={FavoritesScreen}
                options={{ 
                    tabBarLabel: 'Favorites',
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'heart': 'heart-outline'}
                            size={size}
                            color={color}
                        />
                    ),
                }}
            >
            </Tab.Screen>

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size, focused }) => (
                        <Ionicons
                            name={focused ? 'person' : 'person-outline'}
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101014',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#888888',
        marginTop: 10,
    },
    tabBar: {
        backgroundColor: '#18181E',
        borderTopColor: '#292930',
        height: 65,
        paddingBottom: 8,
        paddingTop: 7,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
    },
});
