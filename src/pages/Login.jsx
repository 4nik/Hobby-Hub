import React, { useState, useContext, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { Link, useNavigate, useLocation } from 'react-router';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import userLogo from '../assets/user-logo.png';
import bgFormLight from '../assets/bg-form-light.png';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';

const Login = () => {
    useEffect(() => {
        document.title = 'Login | Hobby Hub';
    }, []);

    const [loading, setLoading] = useState(false);
    const [showReset, setShowReset] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const { signIn, signInWithGoogle, resetPassword } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        try {
            await signIn(email, password);
            toast.success('Logged in successfully');
            navigate(from, { replace: true });
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setLoading(true);
        try {
            await signInWithGoogle();
            toast.success('Logged in with Google successfully');
            navigate(from, { replace: true });
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        try {
            await resetPassword(resetEmail);
            toast.success('Password reset email sent');
        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${bgFormLight})` }}>
            <div className="w-full max-w-md p-8 border border-gray-200 rounded-lg bg-white shadow-md">
                <div className="flex justify-center mb-6">
                    <img src={userLogo} alt="User Logo" className="h-12 w-12 object-contain rounded-full" />
                </div>
                <h1 className="text-2xl font-bold text-center mb-2">Sign in</h1>
                <p className="text-center text-gray-500 mb-6">Welcome back to Hobby Hub.</p>
                {!showReset ? (
                    <>
                        <form onSubmit={handleLogin} className="space-y-4">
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
                                className="w-full py-1 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium cursor-pointer"
                            >
                                {loading ? 'Signing In...' : 'Sign in with email'}
                            </button>
                        </form>
                        <div className="flex justify-between items-center mt-4 mb-6 text-sm">
                            <button type="button" onClick={() => setShowReset(true)} className="text-gray-600 hover:underline cursor-pointer">Forgot password?</button>
                            <Link to="/auth/signup" className="text-gray-600 hover:underline">Don't have an account?</Link>
                        </div>
                        <div className="flex items-center my-4">
                            <hr className="flex-grow border-gray-300" />
                            <span className="mx-3 text-gray-500">OR</span>
                            <hr className="flex-grow border-gray-300" />
                        </div>
                        <button
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            className="w-full py-1 border border-gray-300 rounded flex items-center justify-center text-gray-700 hover:bg-gray-50 cursor-pointer"
                        >
                            <FontAwesomeIcon icon={faGoogle} className="mr-2" />
                            Continue with Google
                        </button>
                    </>
                ) : (
                    <>
                        <form onSubmit={handleResetPassword} className="mt-4 space-y-2">
                            <input
                                type="email"
                                className="input w-full"
                                placeholder="Enter your email"
                                value={resetEmail}
                                onChange={e => setResetEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="w-full py-1 bg-blue-500 hover:bg-blue-600 text-white rounded font-medium cursor-pointer">
                                Send Reset Email
                            </button>
                        </form>
                        <div className="mt-2 text-center">
                            <button
                                type="button"
                                className="text-blue-500 hover:underline cursor-pointer"
                                onClick={() => setShowReset(false)}
                            >
                                Back to Login
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Login;