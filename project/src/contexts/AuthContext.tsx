import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User as FirebaseUser,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth, googleProvider } from '../firebaseconfig';
import { useApp } from './AppContext'; // 1. Import


// const logout = async () => {
//   dispatch({ type: 'LOGOUT' });     // reducer state क्लियर
//   await signOut(auth);              // Firebase/session logout
//   localStorage.clear();             // persisted state भी क्लियर
//   sessionStorage.clear();           // अगर कोई session डेटा हो तो
// };


export interface Post {
  id: number;
  title: string;
  body: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  // ...baaki fields...
}

interface AuthContextType {
  currentUser: FirebaseUser | null;
  loading: boolean;
  user: User | null;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const { dispatch } = useApp(); // 2. Use dispatch

  const signUp = async (email: string, password: string, displayName?: string) => {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await updateProfile(user, { displayName });
    }
  };

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const logout = async () => {
    await signOut(auth);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);

      if (user) {
        dispatch({
          type: 'LOGIN',
          payload: {
            id: user.uid,
            name: user.displayName || '',
            email: user.email || '',
            avatar: user.photoURL || '',
            isSeller: false,
            verified: false,
            joinedAt: user.metadata?.creationTime || new Date().toISOString(),
            preferences: {
              currency: 'INR',
              notifications: true,
              newsletter: false,
              theme: 'light',
            },
            // address: undefined, // optional
          }
        });
      } else {
        dispatch({ type: 'SignOut' });
      }
    });

    return unsubscribe;
  }, [dispatch]);

  const value: AuthContextType = {
    currentUser,
    loading,
    user: null,
    signUp,
    signIn,
    signInWithGoogle,
    logout,
    resetPassword
  };
  

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};