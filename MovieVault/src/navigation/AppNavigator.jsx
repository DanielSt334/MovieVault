import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import MainTabNavigator from './MainTabNavigator';
import MovieDetailsScreen from '../screens/details/MovieScreenDetails';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator
        initialRouteName='Login'
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#101014' },
            }}
        >
            <Stack.Screen
                name="Login"
                component={LoginScreen}
            />

            <Stack.Screen
                name="Register"
                component={RegisterScreen}
            />

            <Stack.Screen
                name="MainTabs"
                component={MainTabNavigator}
            />

            <Stack.Screen
                name="MovieDetails"
                component={MovieDetailsScreen}
            />
        </Stack.Navigator>
    );
}
