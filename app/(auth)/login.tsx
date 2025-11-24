import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { LoginForm } from '../../components/auth/LoginForm';
import { colors, spacing, typography } from '../../constants/theme';

export default function LoginScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Sign In', headerShown: false }} />

            <LoginForm />

            <View style={styles.footer}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                    <Text style={styles.footerLink}>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    footerText: {
        fontSize: typography.base,
        color: colors.gray[600],
    },
    footerLink: {
        fontSize: typography.base,
        color: colors.primary,
        fontWeight: '600',
    },
});