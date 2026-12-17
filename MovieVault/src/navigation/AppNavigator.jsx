import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainTabNavigator from './MainTabNavigator';
import MovieDetailsScreen from '../screens/details/MovieScreenDetails';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: {
                    backgroundColor: '#101014',
                },
            }}
        >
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
