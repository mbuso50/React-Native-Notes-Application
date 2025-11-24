import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Note } from '../../types/types';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';
import { CATEGORIES } from '../../constants/categories';

interface NoteCardProps {
    note: Note;
    onEdit: (note: Note) => void;
    onDelete: (noteId: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
    const category = CATEGORIES.find(cat => cat.value === note.category);

    const handleDelete = () => {
        Alert.alert(
            'Delete Note',
            'Are you sure you want to delete this note?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => onDelete(note.id) },
            ]
        );
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={[styles.categoryBadge, { backgroundColor: category?.color }]}>
                    <Text style={styles.categoryText}>{category?.label}</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity onPress={() => onEdit(note)} style={styles.actionButton}>
                        <MaterialIcons name="edit" size={18} color={colors.gray[600]} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
                        <MaterialIcons name="delete" size={18} color={colors.error} />
                    </TouchableOpacity>
                </View>
            </View>

            {note.title && (
                <Text style={styles.title} numberOfLines={1}>
                    {note.title}
                </Text>
            )}

            <Text style={styles.content} numberOfLines={3}>
                {note.content}
            </Text>

            <View style={styles.footer}>
                <Text style={styles.date}>
                    Created: {formatDate(note.createdAt)}
                </Text>
                {note.updatedAt.getTime() !== note.createdAt.getTime() && (
                    <Text style={styles.date}>
                        Updated: {formatDate(note.updatedAt)}
                    </Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.white,
        borderRadius: borderRadius.lg,
        padding: spacing.md,
        marginBottom: spacing.md,
        shadowColor: colors.black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    categoryBadge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.sm,
    },
    categoryText: {
        fontSize: typography.xs,
        fontWeight: '600',
        color: colors.white,
    },
    actions: {
        flexDirection: 'row',
    },
    actionButton: {
        padding: spacing.xs,
        marginLeft: spacing.xs,
    },
    title: {
        fontSize: typography.lg,
        fontWeight: '600',
        color: colors.black,
        marginBottom: spacing.xs,
    },
    content: {
        fontSize: typography.base,
        color: colors.gray[700],
        lineHeight: 20,
        marginBottom: spacing.sm,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: colors.gray[200],
        paddingTop: spacing.sm,
    },
    date: {
        fontSize: typography.xs,
        color: colors.gray[500],
    },
});