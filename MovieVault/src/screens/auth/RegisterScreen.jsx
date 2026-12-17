import React, { useState } from "react";
import { ActivityIndicator } from "react-native";
import { registerUser } from "../../api/auth";
import { KeyboardAvoidingView, Platform, StatusBar, Text, ScrollView, TouchableOpacity, View, TextInput, StyleSheet } from "react-native";

export default function RegisterScreen({ navigation }) {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

     const validateForm = () => {
        const newErrors = {};

        if (!username.trim()) {
            newErrors.username = 'Username is required.';
        } else if (username.trim().length < 3) {
            newErrors.username = 'Username must be at least 3 characters.';
        } else if (username.trim().length > 20) {
            newErrors.username = 'Username cannot exceed 20 characters.';
        } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
            newErrors.username = 'Use only letters, numbers and underscores.';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!emailRegex.test(email.trim())) {
            newErrors.email = 'Please enter a valid email address.';
        }

        if (!password) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters.';
        } else if (!/[A-Z]/.test(password)) {
            newErrors.password = 'Include at least one uppercase letter.';
        } else if (!/[a-z]/.test(password)) {
            newErrors.password = 'Include at least one lowercase letter.';
        } else if (!/[0-9]/.test(password)) {
            newErrors.password = 'Include at least one number.';
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password.';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        setLoading(true);
        setServerError('');

        try {
            const newUser = await registerUser(username, email, password);

            alert('Account created successfully! Please log in.');

            navigation.replace('Login');

        } catch (error) {
            setServerError(error.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        >
            <StatusBar barStyle="light-content" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.content}>
                    <View style={styles.logoContainer}>
                        <Text style={styles.logo}>
                            MOVIE<Text style={styles.logoAccent}>VAULT</Text>
                        </Text>
                        <Text style={styles.tagline}>
                            Your personal movie collection
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <Text style={styles.heading}>Create account</Text>
                        <Text style={styles.subtitle}>
                            Join MovieVailt and start building your collection.
                        </Text>

                        <Text style={styles.label}>Username</Text>
                        <TextInput
                            style={[styles.input, errors.username && styles.inputError]}
                            placeholder="Choose a username"
                            placeholderTextColor="#777777"
                            value={username}
                            onChangeText={(value) => {
                                setUsername(value);
                                setErrors(prev => ({ ...prev, username: '' }));
                            }}
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        {errors.username ? <Text style={styles.errorText}>{errors.username}</Text> : null}

                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={[styles.input, errors.email && styles.inputError]}
                            placeholder="Enter your email"
                            placeholderTextColor="#777777"
                            value={email}
                            onChangeText={(value) => {
                                setEmail(value);
                                setErrors(prev => ({ ...prev, email: '' }));
                            }}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />
                        {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={[styles.input, errors.password && styles.inputError]}
                            placeholder="Create a password"
                            placeholderTextColor="#777777"
                            value={password}
                            onChangeText={(value) => {
                                setPassword(value);
                                setErrors(prev => ({ ...prev, password: '' }));
                            }}
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

                        <Text style={styles.label}>Confirm Password</Text>
                        <TextInput
                            style={[styles.input, errors.confirmPassword && styles.inputError]}
                            placeholder="Confirm your password"
                            placeholderTextColor="#777777"
                            value={confirmPassword}
                            onChangeText={(value) => {
                                setConfirmPassword(value);
                                setErrors(prev => ({ ...prev, confirmPassword: '' }));
                            }}
                            secureTextEntry
                            autoCapitalize="none"
                        />
                        {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}

                        {serverError ? (
                            <Text style={styles.errorText}>{serverError}</Text>
                        ) : null}

                        <TouchableOpacity
                            style={[styles.registerButton, loading && styles.disabledButton]}
                            onPress={handleRegister}
                            activeOpacity={0.8}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator color="#101014" />
                            ) : (
                                <Text style={styles.registerButtonText}>
                                    CREATE ACCOUNT
                                </Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.loginContainer}>
                            <Text style={styles.loginText}>
                                Already have an account?
                            </Text>

                            <TouchableOpacity onPress={() => navigation.replace('Login')}>
                                <Text style={styles.loginLink}>
                                     Log In
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#101014',
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    content: {
        paddingHorizontal: 25,
        paddingVertical: 35,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 35,
    },
    logo: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    logoAccent: {
        color: '#F5A623',
    },
    tagline: {
        color: '#888888',
        fontSize: 13,
        marginTop: 8,
    },
    form: {
        width: '100%',
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 27,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        color: '#888888',
        fontSize: 14,
        marginBottom: 25,
    },
    label: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 9,
    },
    input: {
        height: 52,
        backgroundColor: '#1C1C23',
        borderWidth: 1,
        borderColor: '#303039',
        borderRadius: 12,
        paddingHorizontal: 15,
        color: '#FFFFFF',
        fontSize: 14,
        marginBottom: 18,
    },
    inputError: {
        borderColor: '#E05252',
    },
    errorText: {
        color: '#E05252',
        fontSize: 12,
        marginBottom: 14,
        marginTop: 3,
    },
    registerButton: {
        height: 53,
        backgroundColor: '#F5A623',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
    },
    registerButtonText: {
        color: '#101014',
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    disabledButton: {
        opacity: 0.6,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 25,
    },
    loginText: {
        color: '#888888',
        fontSize: 14,
    },
    loginLink: {
        color: '#F5A623',
        fontSize: 14,
        fontWeight: 'bold',
    },
});