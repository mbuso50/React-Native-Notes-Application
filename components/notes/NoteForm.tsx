import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { Picker } from '@react-native-picker/picker';
import { Note, Category } from '../../types/types';
import { CATEGORIES } from '../../constants/categories';
import { colors, spacing, borderRadius } from '../../constants/theme';

interface NoteFormProps {
    initialData?: Partial<Note>;
    onSubmit: (data: {
        title: string;
        content: string;
        category: Category;
    }) => Promise<boolean>;
    isLoading?: boolean;
    submitButtonText?: string;
}

export const NoteForm: React.FC<NoteFormProps> = ({
    initialData,
    onSubmit,
    isLoading = false,
    submitButtonText = 'Save Note',
}) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [content, setContent] = useState(initialData?.content || '');
    const [category, setCategory] = useState<Category>(
        (initialData?.category as Category) || 'personal'
    );

    const handleSubmit = async () => {
        if (!content.trim()) {
            Alert.alert('Error', 'Please enter note content');
            return;
        }

        const success = await onSubmit({
            title: title.trim(),
            content: content.trim(),
            category,
        });

        if (success) {
            // Clear form on success if it's a new note
            if (!initialData) {
                setTitle('');
                setContent('');
                setCategory('personal');
            }
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Input
                label="Title (Optional)"
                placeholder="Enter note title"
                value={title}
                onChangeText={setTitle}
                maxLength={100}
            />

            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={category}
                    onValueChange={(value) => setCategory(value as Category)}>
                    {CATEGORIES.map((cat) => (
                        <Picker.Item
                            key={cat.value}
                            label={cat.label}
                            value={cat.value}
                        />
                    ))}
                </Picker>
            </View>

            <Input
                label="Content *"
                placeholder="Enter your note content..."
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={8}
                textAlignVertical="top"
                style={styles.contentInput}
            />

            <Button
                title={submitButtonText}
                onPress={handleSubmit}
                loading={isLoading}
                style={styles.submitButton}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: spacing.md,
    },
    pickerContainer: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.md,
        borderWidth: 1,
        borderColor: colors.gray[300],
        marginBottom: spacing.md,
    },
    contentInput: {
        minHeight: 150,
        textAlignVertical: 'top',
        paddingTop: spacing.sm,
    },
    submitButton: {
        marginTop: spacing.lg,
        marginBottom: spacing.xl,
    },
});