import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    SafeAreaView
} from 'react-native';
import LottieView from 'lottie-react-native';

const ThursdayLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.inner}>

                        {/* --- HERO SECTION (Lottie) --- */}
                        <View style={styles.headerContainer}>
                            {/* Replace 'thursday_anim.json' with your actual file path */}
                            <LottieView
                                source={{ uri: 'https://assets2.lottiefiles.com/packages/lf20_w51pcehl.json' }} // Placeholder animation
                                autoPlay
                                loop
                                style={styles.lottie}
                            />
                            <Text style={styles.tagline}>The best day of the week.</Text>
                        </View>

                        {/* --- INPUT FORM --- */}
                        <View style={styles.formContainer}>
                            <View style={styles.inputWrapper}>
                                <Text style={styles.label}>Email or Phone</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="hello@example.com"
                                    placeholderTextColor="#A0A0A0"
                                    value={email}
                                    onChangeText={setEmail}
                                    autoCapitalize="none"
                                    keyboardType="email-address"
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Text style={styles.label}>Password</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="••••••••"
                                    placeholderTextColor="#A0A0A0"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />
                                <TouchableOpacity style={styles.forgotBtn}>
                                    <Text style={styles.forgotText}>Forgot?</Text>
                                </TouchableOpacity>
                            </View>

                            {/* --- ACTION BUTTONS --- */}
                            <TouchableOpacity style={styles.loginBtn}>
                                <Text style={styles.loginBtnText}>Log In</Text>
                            </TouchableOpacity>

                            <View style={styles.dividerContainer}>
                                <View style={styles.line} />
                                <Text style={styles.orText}>OR</Text>
                                <View style={styles.line} />
                            </View>

                            <TouchableOpacity style={styles.socialBtn}>
                                <Text style={styles.socialBtnText}>Continue with Apple</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Text style={styles.socialBtnText}>Continue with Google</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.socialBtn}>
                                <Text style={styles.socialBtnText}>Continue with Facebook</Text>
                            </TouchableOpacity>
                        </View>

                        {/* --- FOOTER --- */}
                        <View style={styles.footer}>
                            <Text style={styles.footerText}>
                                Don't have an account? <Text style={styles.signupText}>Join the club</Text>
                            </Text>
                        </View>

                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    keyboardView: {
        flex: 1,
    },
    inner: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 20,
    },
    // --- Header Styles ---
    headerContainer: {
        alignItems: 'center',
        marginTop: 20,
        flex: 1,
        justifyContent: 'center',
    },
    lottie: {
        width: 250,
        height: 250,
    },
    tagline: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1A1A1A',
        marginTop: -20, // Adjust based on your animation padding
        letterSpacing: 0.5,
    },
    // --- Form Styles ---
    formContainer: {
        flex: 1.5,
        justifyContent: 'flex-start',
        marginTop: 20,
    },
    inputWrapper: {
        marginBottom: 20,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        height: 55,
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        color: '#000',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    forgotBtn: {
        position: 'absolute',
        right: 0,
        top: 0,
    },
    forgotText: {
        color: '#6B4EFF', // Brand Purple
        fontSize: 12,
        fontWeight: '600',
    },
    // --- Button Styles ---
    loginBtn: {
        backgroundColor: '#1A1A1A', // Bold Black
        height: 55,
        borderRadius: 30, // Pill shape
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#6B4EFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    loginBtnText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    // --- Social / Divider ---
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    orText: {
        marginHorizontal: 10,
        color: '#A0A0A0',
        fontSize: 12,
        fontWeight: '600',
    },
    socialBtn: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        height: 55,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    socialBtnText: {
        color: '#1A1A1A',
        fontSize: 16,
        fontWeight: '600',
    },
    // --- Footer ---
    footer: {
        alignItems: 'center',
        paddingVertical: 10,
    },
    footerText: {
        color: '#888',
        fontSize: 14,
    },
    signupText: {
        color: '#6B4EFF',
        fontWeight: 'bold',
    },
});

export default ThursdayLogin;