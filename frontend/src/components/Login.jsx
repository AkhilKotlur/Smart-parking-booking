import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { Car } from 'lucide-react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/users/login', { email, password });
            login(res.data.user);
            if(res.data.user.role === 'admin') navigate('/admin');
            else navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="flex items-center gap-3">
                        <div className="p-1 bg-indigo-50 rounded-xl"><img src="/images/logo.png" alt="Logo" className="w-10 h-10 rounded-lg" /></div>
                        <h2 className="text-3xl font-extrabold text-slate-900">SmartPark</h2>
                    </div>
                    <h2 className="mt-8 text-2xl font-bold text-slate-900">Sign in to your account</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Or <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">create a new account today</Link>
                    </p>
                    
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Email address</label>
                                <div className="mt-1">
                                    <input required type="email" 
                                        className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        value={email} onChange={e => setEmail(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Password</label>
                                <div className="mt-1">
                                    <input required type="password" 
                                        className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        value={password} onChange={e => setPassword(e.target.value)} />
                                </div>
                            </div>
                        </div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
            <div className="hidden lg:block relative w-0 flex-1 bg-slate-50">
                <img className="absolute inset-0 h-full w-full object-cover" src="/images/hero_login.avif" alt="Smart Parking Garage" />
                <div className="absolute inset-0 bg-indigo-900/10 mix-blend-multiply"></div>
            </div>
        </div>
    );
}
