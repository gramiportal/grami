import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleProvider, signInWithPopup, onAuthStateChanged, FirebaseUser, db, doc, getDoc, setDoc } from '../firebase';

interface AuthContextType {
  user: FirebaseUser | null;
  role: 'admin' | 'sponsor' | 'user' | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [role, setRole] = useState<'admin' | 'sponsor' | 'user' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      try {
        if (firebaseUser) {
          const userEmail = firebaseUser.email?.toLowerCase() || '';
          const isMasterAdmin = userEmail === 'gramiportal@gmail.com';
          
          console.log('User logged in:', userEmail, firebaseUser.uid, 'Master:', isMasterAdmin);

          // 1. Immediate state for Master Admin
          if (isMasterAdmin) {
            setUser(firebaseUser);
            setRole('admin');
            // We don't call setLoading(false) yet to avoid race conditions with the Firestore check
          }

          const userRef = doc(db, 'users', firebaseUser.uid);
          let userSnap;
          
          try {
            userSnap = await getDoc(userRef);
          } catch (e) {
            console.warn('Could not fetch user doc, using defaults:', e);
          }
          
          let userRole: 'admin' | 'sponsor' | 'user' = isMasterAdmin ? 'admin' : 'user';

          if (userSnap?.exists()) {
            userRole = userSnap.data().role as 'admin' | 'sponsor' | 'user';
          } else if (firebaseUser.uid) {
            // Try to create the user doc if it doesn't exist
            try {
              await setDoc(userRef, {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
                role: userRole,
                createdAt: new Date().toISOString()
              }, { merge: true });
            } catch (e) {
              console.error('Failed to auto-create user doc:', e);
            }
          }
          
          // 2. Final sync
          setRole(isMasterAdmin ? 'admin' : userRole);
          setUser(firebaseUser);
        } else {
          setUser(null);
          setRole(null);
        }
      } catch (error) {
        console.error('Critical error in auth state change:', error);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error logging in with Google:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
