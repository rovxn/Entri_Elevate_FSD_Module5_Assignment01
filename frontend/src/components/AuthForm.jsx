import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext.jsx';

const AuthForm = ({ isLogin, toggleAuthMode }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useContext(AuthContext);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
            const res = await axios.post(`http://localhost:6363${endpoint}`, { email, password });
            if (isLogin) {
                login(res.data.token);
                alert("Login Successful");
            } else {
                alert("Registration Successful! Please Login.");
                toggleAuthMode(); // Switch to login after successful register
            }
        } catch (err) {
            alert(err.response?.data?.message || "An error occurred"); // Proper error handling [cite: 40]
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="p-8 bg-white shadow-lg rounded-xl w-96">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
                    {isLogin ? 'CRM Login' : 'Create Account'}
                </h2>
                <input
                    type="email" placeholder="Email"
                    className="w-full p-3 mb-4 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
                    onChange={(e) => setEmail(e.target.value)} required
                />
                <input
                    type="password" placeholder="Password"
                    className="w-full p-3 mb-6 border rounded focus:ring-2 focus:ring-blue-400 outline-none"
                    onChange={(e) => setPassword(e.target.value)} required
                />
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                    {isLogin ? 'Login' : 'Register'}
                </button>
                <div className="mt-4 text-center">
                    <button
                        type="button"
                        onClick={toggleAuthMode}
                        className="text-blue-500 hover:underline focus:outline-none"
                    >
                        {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AuthForm;