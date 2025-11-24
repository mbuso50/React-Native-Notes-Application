import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Input } from '../common/Input';
import { Picker } from '@react-native-picker/picker';
import { colors, spacing } from '../../constants/theme';

interface SearchSortProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    sortBy: 'date-asc' | 'date-desc';
    onSortChange: (sort: 'date-asc' | 'date-desc') => void;
}

export const SearchSort: React.FC<SearchSortProps> = ({
    searchQuery,
    onSearchChange,
    sortBy,
    onSortChange,
}) => {
    return (
        <View style={styles.container}>
            <Input
                placeholder="Search notes..."
                value={searchQuery}
                onChangeText={onSearchChange}
                style={styles.searchInput}
            />

            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={sortBy}
                    onValueChange={onSortChange}
                    style={styles.picker}>
                    <Picker.Item label="Newest First" value="date-desc" />
                    <Picker.Item label="Oldest First" value="date-asc" />
                </Picker>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.md,
    },
    searchInput: {
        marginBottom: spacing.sm,
    },
    pickerContainer: {
        backgroundColor: colors.white,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.gray[300],
    },
    picker: {
        height: 44,
    },
});