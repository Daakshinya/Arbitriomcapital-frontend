// FILE: frontend/src/components/Register.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ 
        username: '', 
        password: '', 
        role: 'investor',
        email: '',
        phone: ''
    });

    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const API_BASE = process.env.REACT_APP_API_BASE || "http://127.0.0.1:5000";

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMessage('');

        // --- VALIDATIONS ---
        if (formData.username !== formData.email) {
            setError("Username must match your email address.");
            return;
        }
        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        try {
            await axios.post(`${API_BASE}/api/auth/register`, formData);
            setSuccessMessage("Registration successful! Please check your email for verification. Redirecting to login...");
            
            // Redirect after 3s
            setTimeout(() => navigate('/login'), 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.');
        }
    };

    // Auto-clear messages
    useEffect(() => {
        if (successMessage || error) {
            const timer = setTimeout(() => {
                setSuccessMessage('');
                setError('');
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [successMessage, error]);

    return (
        <div className="flex items-center justify-center py-12">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg border">
                <h2 className="text-3xl font-bold text-center text-gray-800">Create Your Account</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Username */}
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">
                            Username (must be same as email)
                        </label>
                        <input 
                            type="text" 
                            name="username" 
                            onChange={handleChange} 
                            required 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md" 
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Password</label>
                        <input 
                            type="password" 
                            name="password" 
                            onChange={handleChange} 
                            required 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md" 
                        />
                        <small className="text-gray-500">At least 6 characters</small>
                    </div>
                    
                    {/* Email */}
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Email Address</label>
                        <input 
                            type="email" 
                            name="email" 
                            onChange={handleChange} 
                            required 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md" 
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Phone Number (Optional)</label>
                        <input 
                            type="tel" 
                            name="phone" 
                            onChange={handleChange} 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md" 
                        />
                    </div>

                    {/* Role */}
                    <div>
                        <label className="text-sm font-bold text-gray-600 block">Register as:</label>
                        <select 
                            name="role" 
                            value={formData.role} 
                            onChange={handleChange} 
                            className="w-full p-3 mt-1 text-gray-900 border rounded-md bg-white"
                        >
                            <option value="investor">Investor (Bidding on assets)</option>
                            <option value="bank">Bank Representative (Uploading assets)</option>
                        </select>
                    </div>

                    {/* Error/Success Messages */}
                    {error && <p className="text-red-500 text-center font-semibold">{error}</p>}
                    {successMessage && <p className="text-green-600 text-center font-semibold">{successMessage}</p>}

                    {/* Submit Button */}
                    <div>
                        <button 
                            type="submit" 
                            className="w-full px-4 py-3 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700"
                        >
                            Register
                        </button>
                    </div>
                </form>

                <p className="text-center">
                    Already have an account?{" "}
                    <Link to="/login" className="font-bold text-blue-600 hover:underline">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
