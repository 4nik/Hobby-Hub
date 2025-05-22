import React, { useState, useContext, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router'
import AuthContext from '../context/AuthContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGoogle } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons'
import { toast } from 'react-toastify'
import userLogo from '../assets/user-logo.png'
import bgFormLight from '../assets/bg-form-light.png'

const Register = () => {
    useEffect(() => {
        document.title = 'Register';
    }, []);
    const [loading, setLoading] = useState(false)
    const { signUp, signInWithGoogle } = useContext(AuthContext)
    const navigate = useNavigate()
    const location = useLocation()
    const from = location.state?.from?.pathname || '/'

    const validatePassword = (password) => {
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters')
            return false
        }
        if (!/[A-Z]/.test(password)) {
            toast.error('Password must contain at least one uppercase letter')
            return false
        }
        if (!/[a-z]/.test(password)) {
            toast.error('Password must contain at least one lowercase letter')
            return false
        }
        return true
    }

    const handleSignUp = async (e) => {
        e.preventDefault()
        setLoading(true)
        const form = e.target
        const displayName = form.name.value
        const email = form.email.value
        const photoURL = form.photoURL.value
        const password = form.password.value
        if (!validatePassword(password)) {
            setLoading(false)
            return
        }
        try {
            await signUp(email, password, displayName, photoURL)
            toast.success('Account created successfully')
            navigate(from, { replace: true })
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setLoading(true)
        try {
            await signInWithGoogle()
            toast.success('Logged in with Google successfully')
            navigate(from, { replace: true })
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" 
             style={{ backgroundImage: `url(${bgFormLight})` }}>
            <div className="w-full max-w-md p-8 border border-gray-200 rounded-lg bg-white shadow-md">
                <div className="flex justify-center mb-6">
                    <img src={userLogo} alt="User Logo" className="h-12 w-12 object-contain rounded-full" />
                </div>
                
                <h1 className="text-2xl font-bold text-center mb-2">Sign up</h1>
                <p className="text-center text-gray-500 mb-6">
                    Create a new account to get started with Hobby Hub.
                </p>
                
                <form onSubmit={handleSignUp} className="space-y-4">
                    <div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <FontAwesomeIcon icon={faEnvelope} className="text-gray-400" />
                            </div>
                            <input
                                name="email"
                                type="email"
                                placeholder="Enter your Email"
                                required
                                className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <input
                            name="name"
                            type="text"
                            placeholder="Full Name"
                            required
                            className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <div>
                        <input
                            name="photoURL"
                            type="url"
                            placeholder="Photo URL"
                            required
                            className="w-full px-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <FontAwesomeIcon icon={faLock} className="text-gray-400" />
                        </div>
                        <input
                            name="password"
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full pl-10 pr-4 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-1 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium"
                    >
                        {loading ? 'Signing Up...' : 'Sign up with email'}
                    </button>
                </form>
                
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-gray-300" />
                    <span className="mx-3 text-gray-500">OR</span>
                    <hr className="flex-grow border-gray-300" />
                </div>
                
                <button
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full py-1 mb-4 border border-gray-300 rounded flex items-center justify-center text-gray-700 hover:bg-gray-50"
                >
                    <FontAwesomeIcon icon={faGoogle} className="mr-2" />
                    Sign up with Google
                </button>
                
                <p className="mt-6 text-center text-gray-600">
                    Already have an account? <Link to="/auth/login" className="font-medium text-blue-500 hover:underline">Sign in</Link>
                </p>
            </div>
        </div>
    )
}

export default Register