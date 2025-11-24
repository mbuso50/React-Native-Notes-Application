import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Note } from '../types/types';

const USERS_KEY = '@notesapp_users';
const NOTES_KEY = '@notesapp_notes';
const CURRENT_USER_KEY = '@notesapp_current_user';

export const storage = {
    // User management
    async getUsers(): Promise<User[]> {
        try {
            const users = await AsyncStorage.getItem(USERS_KEY);
            return users ? JSON.parse(users) : [];
        } catch (error) {
            console.error('Error getting users:', error);
            return [];
        }
    },

    async saveUsers(users: User[]): Promise<void> {
        try {
            await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
        } catch (error) {
            console.error('Error saving users:', error);
        }
    },

    async getCurrentUser(): Promise<User | null> {
        try {
            const user = await AsyncStorage.getItem(CURRENT_USER_KEY);
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    },

    async setCurrentUser(user: User | null): Promise<void> {
        try {
            if (user) {
                await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            } else {
                await AsyncStorage.removeItem(CURRENT_USER_KEY);
            }
        } catch (error) {
            console.error('Error setting current user:', error);
        }
    },

    // Notes management
    async getNotes(userId: string): Promise<Note[]> {
        try {
            const allNotes = await AsyncStorage.getItem(NOTES_KEY);
            const notes: Note[] = allNotes ? JSON.parse(allNotes) : [];
            return notes.filter(note => note.userId === userId);
        } catch (error) {
            console.error('Error getting notes:', error);
            return [];
        }
    },

    async saveNotes(notes: Note[]): Promise<void> {
        try {
            await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
        } catch (error) {
            console.error('Error saving notes:', error);
        }
    },

    async addNote(note: Note): Promise<void> {
        try {
            const existingNotes = await AsyncStorage.getItem(NOTES_KEY);
            const notes: Note[] = existingNotes ? JSON.parse(existingNotes) : [];
            notes.push(note);
            await this.saveNotes(notes);
        } catch (error) {
            console.error('Error adding note:', error);
        }
    },

    async updateNote(updatedNote: Note): Promise<void> {
        try {
            const existingNotes = await AsyncStorage.getItem(NOTES_KEY);
            const notes: Note[] = existingNotes ? JSON.parse(existingNotes) : [];
            const index = notes.findIndex(note => note.id === updatedNote.id);
            if (index !== -1) {
                notes[index] = updatedNote;
                await this.saveNotes(notes);
            }
        } catch (error) {
            console.error('Error updating note:', error);
        }
    },

    async deleteNote(noteId: string): Promise<void> {
        try {
            const existingNotes = await AsyncStorage.getItem(NOTES_KEY);
            const notes: Note[] = existingNotes ? JSON.parse(existingNotes) : [];
            const filteredNotes = notes.filter(note => note.id !== noteId);
            await this.saveNotes(filteredNotes);
        } catch (error) {
            console.error('Error deleting note:', error);
        }
    },
};