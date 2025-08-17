import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = ({ setUser }) => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState(''); // New state for success messages
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();
    const location = useLocation(); // To read query parameters

    // Check for a verification success message or other messages when the component mounts
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        if (queryParams.get('verified') === 'true') {
            setSuccessMessage('Your email has been successfully verified! You can now log in.');
            // Optionally remove the query parameter from the URL after displaying
            navigate(location.pathname, { replace: true });
        } else if (queryParams.get('message') === 'already_verified') {
            setSuccessMessage('Your email was already verified. You can now log in.');
            navigate(location.pathname, { replace: true });
        } else if (queryParams.get('message') === 'invalid_token') {
            setError('The email verification link is invalid or has expired. Please try registering again.');
            navigate(location.pathname, { replace: true });
        }
    }, [location, navigate]); // Depend on location and navigate

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage(''); // Clear any previous success message
        setIsSubmitting(true);
        try {
            // Send the login request to the backend
            const res = await axios.post('http://127.0.0.1:5000/api/auth/login', formData);
            
            // On success, update the global state in App.js
            setUser(res.data.user);
            
            // Save the user object to local storage to stay logged in
            localStorage.setItem('user', JSON.stringify(res.data.user));
            
            // Redirect to the main home page
            navigate('/home');

        } catch (err) {
            // Specific error handling for unverified email (HTTP 403)
            if (err.response && err.response.status === 403) {
                setError(err.response.data.error || 'Your email is not verified. Please check your inbox for a verification link.');
            } else {
                setError(err.response?.data?.error || 'Login failed. Please check your credentials and try again.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg border">
                <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h2>
                <p className="text-center text-gray-600">Log in to access your auctions and assets.</p>
                {successMessage && (
                    <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded" role="alert">
                        <p className="font-bold">Success!</p>
                        <p>{successMessage}</p>
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Username</label>
                        <input 
                            type="text" 
                            name="username" 
                            value={formData.username}
                            onChange={handleChange} 
                            required 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            value={formData.password}
                            onChange={handleChange} 
                            required 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        />
                    </div>
                    {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
                    <div>
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full px-4 py-3 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                        >
                            {isSubmitting ? 'Logging in...' : 'Login'}
                        </button>
                    </div>
                </form>
                <p className="text-center text-sm text-gray-600">
                    Don't have an account? <Link to="/register" className="font-bold text-blue-600 hover:underline">Register Here</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;