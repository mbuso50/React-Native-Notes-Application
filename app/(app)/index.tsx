import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Alert,
    RefreshControl,
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useNotes } from '../../hooks/useNotes';
import { useAuth } from '../../hooks/useAuth';
import { NoteCard } from '../../components/notes/NoteCard';
import { SearchSort } from '../../components/notes/SearchSort';
import { Button } from '../../components/common/Button';
import { colors, spacing, typography } from '../../constants/theme';
import { CATEGORIES } from '../../constants/categories';

export default function NotesScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const {
        notes,
        isLoading,
        deleteNote,
        searchNotes,
        sortNotes,
        refreshNotes
    } = useNotes();

    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'date-asc' | 'date-desc'>('date-desc');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [refreshing, setRefreshing] = useState(false);

    const filteredNotes = useMemo(() => {
        let filtered = searchQuery ? searchNotes(searchQuery) : notes;

        if (selectedCategory !== 'all') {
            filtered = filtered.filter(note => note.category === selectedCategory);
        }

        return sortNotes(filtered, sortBy);
    }, [notes, searchQuery, sortBy, selectedCategory]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await refreshNotes();
        setRefreshing(false);
    };

    const handleEditNote = (note: any) => {
        router.push(`/(app)/edit/${note.id}`);
    };

    const handleDeleteNote = async (noteId: string) => {
        const success = await deleteNote(noteId);
        if (success) {
            Alert.alert('Success', 'Note deleted successfully');
        } else {
            Alert.alert('Error', 'Failed to delete note');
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

    if (isLoading && !refreshing) {
        return (
            <View style={styles.centerContainer}>
                <Text>Loading notes...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen
                options={{
                    title: 'My Notes',
                    headerRight: () => (
                        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
                            <MaterialIcons name="logout" size={24} color={colors.white} />
                        </TouchableOpacity>
                    ),
                }}
            />

            <SearchSort
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
            />

            {/* Category Filter */}
            <View style={styles.categoriesContainer}>
                <Text style={styles.sectionTitle}>Categories</Text>
                <FlatList
                    horizontal
                    data={[{ value: 'all', label: 'All', color: colors.primary }, ...CATEGORIES]}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[
                                styles.categoryChip,
                                { backgroundColor: item.color },
                                selectedCategory === item.value && styles.selectedCategory,
                            ]}
                            onPress={() => setSelectedCategory(item.value)}>
                            <Text style={[
                                styles.categoryChipText,
                                selectedCategory === item.value && styles.selectedCategoryText,
                            ]}>
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    )}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesList}
                />
            </View>

            {/* Notes List */}
            <FlatList
                data={filteredNotes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <NoteCard
                        note={item}
                        onEdit={handleEditNote}
                        onDelete={handleDeleteNote}
                    />
                )}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <MaterialIcons name="notes" size={64} color={colors.gray[300]} />
                        <Text style={styles.emptyText}>
                            {searchQuery ? 'No notes found matching your search' : 'No notes yet'}
                        </Text>
                        {!searchQuery && (
                            <Button
                                title="Create Your First Note"
                                onPress={() => router.push('/(app)/create')}
                                style={styles.emptyButton}
                            />
                        )}
                    </View>
                }
                contentContainerStyle={styles.notesList}
            />

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/(app)/create')}>
                <MaterialIcons name="add" size={24} color={colors.white} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.md,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoutButton: {
        padding: spacing.xs,
    },
    categoriesContainer: {
        marginBottom: spacing.lg,
    },
    sectionTitle: {
        fontSize: typography.lg,
        fontWeight: '600',
        color: colors.black,
        marginBottom: spacing.sm,
    },
    categoriesList: {
        paddingVertical: spacing.xs,
    },
    categoryChip: {
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 20,
        marginRight: spacing.sm,
        minWidth: 80,
        alignItems: 'center',
    },
    selectedCategory: {
        borderWidth: 2,
        borderColor: colors.white,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    categoryChipText: {
        fontSize: typography.sm,
        fontWeight: '600',
        color: colors.white,
    },
    selectedCategoryText: {
        fontWeight: '700',
    },
    notesList: {
        flexGrow: 1,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.xxl,
    },
    emptyText: {
        fontSize: typography.lg,
        color: colors.gray[500],
        textAlign: 'center',
        marginVertical: spacing.md,
    },
    emptyButton: {
        marginTop: spacing.md,
    },
    fab: {
        position: 'absolute',
        right: spacing.lg,
        bottom: spacing.lg,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
});