import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Alert,
    TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { colors, spacing, typography } from '../../constants/theme';

export default function ProfileScreen() {
    const { user, updateProfile, logout } = useAuth();
    const [email, setEmail] = useState(user?.email || '');
    const [username, setUsername] = useState(user?.username || '');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleUpdateProfile = async () => {
        if (!email || !username) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        const updates: any = { email, username };

        if (currentPassword || newPassword || confirmPassword) {
            if (!currentPassword || !newPassword || !confirmPassword) {
                Alert.alert('Error', 'Please fill in all password fields to change password');
                return;
            }

            if (newPassword.length < 6) {
                Alert.alert('Error', 'New password must be at least 6 characters long');
                return;
            }

            if (newPassword !== confirmPassword) {
                Alert.alert('Error', 'New passwords do not match');
                return;
            }

            updates.password = newPassword;
        }

        setIsLoading(true);
        const success = await updateProfile(updates);
        setIsLoading(false);

        if (success) {
            Alert.alert('Success', 'Profile updated successfully');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } else {
            Alert.alert('Error', 'Failed to update profile');
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Logout', style: 'destructive', onPress: logout },
            ]
        );
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <ScrollView style={styles.container}>
            <Stack.Screen options={{ title: 'Profile' }} />

            <View style={styles.header}>
                <View style={styles.avatar}>
                    <MaterialIcons name="person" size={40} color={colors.white} />
                </View>
                <Text style={styles.username}>{user?.username}</Text>
                <Text style={styles.email}>{user?.email}</Text>
                <Text style={styles.memberSince}>
                    Member since {formatDate(user?.createdAt || new Date())}
                </Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Profile Information</Text>

                <Input
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <Input
                    label="Username"
                    placeholder="Enter your username"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                />
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Change Password</Text>
                <Text style={styles.sectionSubtitle}>
                    Leave blank to keep current password
                </Text>

                <Input
                    label="Current Password"
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChangeText={setCurrentPassword}
                    secureTextEntry
                />

                <Input
                    label="New Password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                />

                <Input
                    label="Confirm New Password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />
            </View>

            <Button
                title="Update Profile"
                onPress={handleUpdateProfile}
                loading={isLoading}
                style={styles.updateButton}
            />

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                <MaterialIcons name="logout" size={20} color={colors.error} />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        backgroundColor: colors.white,
        alignItems: 'center',
        padding: spacing.xl,
        marginBottom: spacing.md,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    username: {
        fontSize: typography.xl,
        fontWeight: 'bold',
        color: colors.black,
        marginBottom: spacing.xs,
    },
    email: {
        fontSize: typography.base,
        color: colors.gray[600],
        marginBottom: spacing.xs,
    },
    memberSince: {
        fontSize: typography.sm,
        color: colors.gray[500],
    },
    section: {
        backgroundColor: colors.white,
        padding: spacing.lg,
        marginBottom: spacing.md,
    },
    sectionTitle: {
        fontSize: typography.lg,
        fontWeight: '600',
        color: colors.black,
        marginBottom: spacing.sm,
    },
    sectionSubtitle: {
        fontSize: typography.sm,
        color: colors.gray[600],
        marginBottom: spacing.md,
    },
    updateButton: {
        margin: spacing.lg,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.white,
        padding: spacing.lg,
        margin: spacing.lg,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.error,
    },
    logoutText: {
        color: colors.error,
        fontSize: typography.base,
        fontWeight: '600',
        marginLeft: spacing.sm,
    },
});