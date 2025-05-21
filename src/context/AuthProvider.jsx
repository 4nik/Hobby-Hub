import React, { useState, useEffect } from 'react'
import AuthContext from './AuthContext'
import { auth } from '../firebaase.init'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  updateProfile,
  signOut,
  sendPasswordResetEmail
} from 'firebase/auth'

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const googleProvider = new GoogleAuthProvider()

  const signUp = (email, password, displayName, photoURL) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        return updateProfile(auth.currentUser, {
          displayName,
          photoURL,
        }).then(() => {
          setUser(auth.currentUser)
          setLoading(false)
          return result
        })
      })
  }

  const signIn = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password)
      .finally(() => setLoading(false))
  }

  const signInWithGoogle = () => {
    setLoading(true)
    return signInWithPopup(auth, googleProvider)
      .finally(() => setLoading(false))
  }

  const logOut = () => {
    setLoading(true)
    return signOut(auth)
      .finally(() => setLoading(false))
  }

  const resetPassword = (email) => {
    setLoading(true)
    return sendPasswordResetEmail(auth, email)
      .finally(() => setLoading(false))
  }

  const updateUserProfile = (displayName, photoURL) => {
    setLoading(true)
    return updateProfile(auth.currentUser, { displayName, photoURL })
      .then(() => {
        setUser(auth.currentUser)
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const authInfo = {
    user,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    logOut,
    updateUserProfile,
    resetPassword,
  }

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider