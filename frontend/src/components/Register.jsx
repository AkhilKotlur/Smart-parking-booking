import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { Car } from 'lucide-react';

export default function Register() {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', password: '', registration_id: `REG-${Date.now()}` });
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/users/register', formData);
            login({ user_id: res.data.userId, name: formData.name, email: formData.email, role: res.data.role });
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
        }
    };

    return (
        <div className="min-h-screen flex bg-white">
            <div className="hidden lg:block relative w-0 flex-1 bg-slate-50">
                <img className="absolute inset-0 h-full w-full object-cover" src="/images/hero_login.avif" alt="Smart Parking Garage" />
                <div className="absolute inset-0 bg-indigo-900/10 mix-blend-multiply"></div>
            </div>
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="flex items-center gap-3">
                        <div className="p-1 bg-indigo-50 rounded-xl"><img src="/images/logo.png" alt="Logo" className="w-10 h-10 rounded-lg" /></div>
                        <h2 className="text-3xl font-extrabold text-slate-900">SmartPark</h2>
                    </div>
                    <h2 className="mt-8 text-2xl font-bold text-slate-900">Create an account</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Already have an account? <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">Sign in instead</Link>
                    </p>
                    
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                                <input required className="mt-1 appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    onChange={e => setFormData({...formData, name: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Email address</label>
                                <input required type="email" className="mt-1 appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    onChange={e => setFormData({...formData, email: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Phone Number</label>
                                <input required className="mt-1 appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    onChange={e => setFormData({...formData, phone: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Password</label>
                                <input required type="password" className="mt-1 appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                    onChange={e => setFormData({...formData, password: e.target.value})} />
                            </div>
                        </div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                            Register Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
