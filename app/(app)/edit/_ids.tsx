import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useNotes } from '../../../hooks/useNotes';
import { NoteForm } from '../../../components/notes/NoteForm';
import { Note } from '../../../types/types';
import { colors, spacing, typography } from '../../../constants/theme';

export default function EditNoteScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { notes, updateNote } = useNotes();
    const [note, setNote] = useState<Note | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const foundNote = notes.find(n => n.id === id);
        if (foundNote) {
            setNote(foundNote);
        } else {
            Alert.alert('Error', 'Note not found', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        }
    }, [id, notes]);

    const handleSubmit = async (noteData: {
        title: string;
        content: string;
        category: any;
    }) => {
        if (!note) return false;

        setIsLoading(true);
        const success = await updateNote(note.id, noteData);
        setIsLoading(false);

        if (success) {
            Alert.alert('Success', 'Note updated successfully', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        } else {
            Alert.alert('Error', 'Failed to update note');
        }

        return success;
    };

    if (!note) {
        return (
            <View style={styles.centerContainer}>
                <Text>Loading...</Text>
            </View>
        );
    }

    return (
        <>
            <Stack.Screen options={{ title: 'Edit Note' }} />
            <NoteForm
                initialData={note}
                onSubmit={handleSubmit}
                isLoading={isLoading}
                submitButtonText="Update Note"
            />
        </>
    );
}

const styles = StyleSheet.create({
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
});