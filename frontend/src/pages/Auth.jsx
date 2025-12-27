import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, signup } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        let success;
        if (isLogin) {
            success = await login(username, password);
        } else {
            success = await signup(username, password);
        }
        setLoading(false);
        if (success) {
            navigate('/chat');
        } else {
            alert('Authentication failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
            <div className="w-full max-w-md">
                {/* Logo/Header Section */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h1>
                    <p className="text-gray-600">
                        {isLogin ? 'Sign in to continue your conversations' : 'Join us and start chatting'}
                    </p>
                </div>

                {/* Card */}
                <div className="card bg-base-100 shadow-2xl border border-gray-100">
                    <div className="card-body">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Username Input */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Username</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter your username"
                                    className="input input-bordered w-full focus:input-primary"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Password Input */}
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Password</span>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    className="input input-bordered w-full focus:input-primary"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="form-control mt-6">
                                <button
                                    type="submit"
                                    className={`btn btn-primary w-full ${loading ? 'btn-disabled' : ''}`}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="loading loading-spinner"></span>
                                            Processing...
                                        </>
                                    ) : (
                                        isLogin ? 'Sign In' : 'Sign Up'
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* Divider */}
                        <div className="divider text-sm text-gray-500">OR</div>

                        {/* Toggle Login/Signup */}
                        <div className="text-center">
                            <p className="text-sm text-gray-600 mb-2">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}
                            </p>
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="btn btn-ghost btn-sm text-primary hover:text-primary-focus"
                            >
                                {isLogin ? 'Create new account' : 'Sign in instead'}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6 text-sm text-gray-500">
                    <p>Experience our ChatGURU </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;

