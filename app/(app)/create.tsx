import React, { useState } from 'react';
import { Alert } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useNotes } from '../../hooks/useNotes';
import { NoteForm } from '../../components/notes/NoteForm';

export default function CreateNoteScreen() {
    const router = useRouter();
    const { createNote } = useNotes();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (noteData: {
        title: string;
        content: string;
        category: any;
    }) => {
        setIsLoading(true);
        const success = await createNote(noteData);
        setIsLoading(false);

        if (success) {
            Alert.alert('Success', 'Note created successfully', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        } else {
            Alert.alert('Error', 'Failed to create note');
        }

        return success;
    };

    return (
        <>
            <Stack.Screen options={{ title: 'Create Note' }} />
            <NoteForm
                onSubmit={handleSubmit}
                isLoading={isLoading}
                submitButtonText="Create Note"
            />
        </>
    );
}