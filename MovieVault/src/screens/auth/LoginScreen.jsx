import { saveSession } from "../../api/sessions";
import { useState } from "react";
import { loginUser } from "../../api/auth";
import { ScrollView, StatusBar, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, StyleSheet, Platform, ActivityIndicator } from "react-native";
import { useAuth } from "../../context/AuthContext";


export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState('');

    const { login } = useAuth();

    const handleLogin = async () => {
        const newErrors = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!email.trim()) {
            newErrors.email = 'Email is required.';
        } else if(!emailRegex.test(email.trim())) {
            newErrors.email = 'Please enter a valid email address.';
        }

         if (!password) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters.';
        }

        setErrors(newErrors);   

        if (Object.keys(newErrors).length > 0) {
            return;
        }
        
        setLoading(true);
        setServerError('');

        try {
            const user = await loginUser(email, password);

            const session = await saveSession(user);

            login(session);

            console.log('Login successful:', user.username);

        } catch (error) {
            setServerError(
                error.message || 'Something went wrong. Please try again.'
            );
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
                        <Text style={styles.heading}>Welcome Back</Text>
                        <Text style={styles.subtitle}>
                            Sign in to continue exploring movies.
                        </Text>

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
                            placeholder="Enter your password"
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

                        {serverError ? (
                            <Text style={styles.errorText}>{serverError}</Text>
                        ) : null}

                        <TouchableOpacity
                            style={[styles.loginButton, loading && styles.disabledButton]}
                            onPress={handleLogin}
                            activeOpacity={0.8}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator color="#101014" />
                            ) : (
                                <Text style={styles.loginButtonText}>
                                    LOG IN
                                </Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.registerContainer}>
                            <Text style={styles.registerText}>
                                Don't have an account?
                            </Text>

                            <TouchableOpacity onPress={() => navigation.replace('Register')}>
                                <Text style={styles.registerLink}>
                                    {' '}Sign Up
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
        paddingVertical: 40,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 55,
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
        marginBottom: 30,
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
        marginBottom: 22,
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
    loginButton: {
        height: 53,
        backgroundColor: '#F5A623',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    loginButtonText: {
        color: '#101014',
        fontSize: 15,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    disabledButton: {
    opacity: 0.6,
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 25,
    },
    registerText: {
        color: '#888888',
        fontSize: 14,
    },
    registerLink: {
        color: '#F5A623',
        fontSize: 14,
        fontWeight: 'bold',
    },
});