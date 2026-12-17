import * as SecureStore from 'expo-secure-store';

const SESSION_KEY = 'movievault_user_session';

export const saveSession = async (user) => {
    const session = {
        userId: user.id,
        username: user.username,
        email: user.email,
        token: `${user.id}-${Date.now()}`,
    };

    await SecureStore.setItemAsync(
        SESSION_KEY,
        JSON.stringify(session)
    );

    return session;
};

export const getSession = async () => {
    const session = await SecureStore.getItemAsync(SESSION_KEY);

    return session ? JSON.parse(session) : null;
};

export const removeSession = async () => {
    await SecureStore.deleteItemAsync(SESSION_KEY);
};