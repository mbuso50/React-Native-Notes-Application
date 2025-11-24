export interface User {
    id: string;
    email: string;
    username: string;
    password: string;
    createdAt: Date;
}

export interface Note {
    id: string;
    title: string;
    content: string;
    category: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
}

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type AppStackParamList = {
    Notes: undefined;
    CreateNote: undefined;
    EditNote: { id: string };
    Profile: undefined;
};

export type Category = 'work' | 'study' | 'personal' | 'other';