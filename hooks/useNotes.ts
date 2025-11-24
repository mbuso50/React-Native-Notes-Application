import { useState, useEffect } from 'react';
import { Note, Category } from '../types/types';
import { storage } from '../utils/storage';
import { useAuth } from './useAuth';

export const useNotes = () => {
    const { user } = useAuth();
    const [notes, setNotes] = useState<Note[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (user) {
            loadNotes();
        }
    }, [user]);

    const loadNotes = async () => {
        if (!user) return;

        setIsLoading(true);
        try {
            const userNotes = await storage.getNotes(user.id);
            setNotes(userNotes);
        } catch (error) {
            console.error('Error loading notes:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const createNote = async (noteData: Omit<Note, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<boolean> => {
        if (!user) return false;

        try {
            const newNote: Note = {
                ...noteData,
                id: Date.now().toString(),
                userId: user.id,
                createdAt: new Date(),
                updatedAt: new Date(),
            };

            await storage.addNote(newNote);
            await loadNotes();
            return true;
        } catch (error) {
            console.error('Error creating note:', error);
            return false;
        }
    };

    const updateNote = async (noteId: string, updates: Partial<Note>): Promise<boolean> => {
        try {
            const existingNotes = await storage.getNotes(user?.id || '');
            const note = existingNotes.find(n => n.id === noteId);

            if (!note) return false;

            const updatedNote: Note = {
                ...note,
                ...updates,
                updatedAt: new Date(),
            };

            await storage.updateNote(updatedNote);
            await loadNotes();
            return true;
        } catch (error) {
            console.error('Error updating note:', error);
            return false;
        }
    };

    const deleteNote = async (noteId: string): Promise<boolean> => {
        try {
            await storage.deleteNote(noteId);
            await loadNotes();
            return true;
        } catch (error) {
            console.error('Error deleting note:', error);
            return false;
        }
    };

    const searchNotes = (query: string): Note[] => {
        if (!query.trim()) return notes;

        const searchTerms = query.toLowerCase().split(' ');
        return notes.filter(note => {
            const noteText = `${note.title} ${note.content}`.toLowerCase();
            return searchTerms.some(term => noteText.includes(term));
        });
    };

    const sortNotes = (notes: Note[], sortBy: 'date-asc' | 'date-desc'): Note[] => {
        return [...notes].sort((a, b) => {
            if (sortBy === 'date-asc') {
                return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            } else {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
        });
    };

    const getNotesByCategory = (category: Category): Note[] => {
        return notes.filter(note => note.category === category);
    };

    return {
        notes,
        isLoading,
        createNote,
        updateNote,
        deleteNote,
        searchNotes,
        sortNotes,
        getNotesByCategory,
        refreshNotes: loadNotes,
    };
};