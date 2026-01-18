import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    User as FirebaseUser,
    UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';
import { User, UserRole } from '@/types';

const googleProvider = new GoogleAuthProvider();

export const registerUser = async (
    email: string,
    password: string,
    name: string,
    role: UserRole
): Promise<User> => {
    try {
        // Create user in Firebase Auth
        const userCredential: UserCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        // Create user document in Firestore
        const userData: Omit<User, 'id'> = {
            email,
            name,
            role,
            createdAt: serverTimestamp() as any,
        };

        await setDoc(doc(db, 'users', userCredential.user.uid), userData);

        return {
            id: userCredential.user.uid,
            ...userData,
        } as User;
    } catch (error: any) {
        throw new Error(error.message || 'Registration failed');
    }
};

export const loginUser = async (
    email: string,
    password: string
): Promise<UserCredential> => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential;
    } catch (error: any) {
        throw new Error(error.message || 'Login failed');
    }
};

export const signInWithGoogle = async (): Promise<{ user: FirebaseUser; isNewUser: boolean }> => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;

        // Check if user document exists
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const isNewUser = !userDoc.exists();

        return { user, isNewUser };
    } catch (error: any) {
        throw new Error(error.message || 'Google sign-in failed');
    }
};

export const completeGoogleSignUp = async (
    userId: string,
    name: string,
    email: string,
    role: UserRole
): Promise<User> => {
    try {
        const userData: Omit<User, 'id'> = {
            email,
            name,
            role,
            createdAt: serverTimestamp() as any,
        };

        await setDoc(doc(db, 'users', userId), userData);

        return {
            id: userId,
            ...userData,
        } as User;
    } catch (error: any) {
        throw new Error(error.message || 'Failed to complete Google sign-up');
    }
};

export const logoutUser = async (): Promise<void> => {
    try {
        await signOut(auth);
    } catch (error: any) {
        throw new Error(error.message || 'Logout failed');
    }
};

export const getUserData = async (uid: string): Promise<User | null> => {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return {
                id: userDoc.id,
                ...userDoc.data(),
            } as User;
        }
        return null;
    } catch (error: any) {
        console.error('Error fetching user data:', error);
        return null;
    }
};

export const getCurrentUser = (): FirebaseUser | null => {
    return auth.currentUser;
};
