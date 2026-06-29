import React, { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Clock, MapPin, Calendar, CheckCircle, Car } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const { user } = useAuth();
    const userId = user?.user_id;
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userId) {
            api.get(`/reservations/user/${userId}`)
               .then(res => setReservations(res.data))
               .catch(console.error)
               .finally(() => setLoading(false));
        }
    }, [userId]);

    return (
        <div className="space-y-8">
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl">
                <div className="absolute inset-0">
                    <img src="/images/mall_dashboard.png" alt="Dashboard Hero" className="w-full h-full object-cover opacity-50" />
                </div>
                <div className="relative px-8 py-16 sm:px-16 sm:py-24">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                        Welcome back, {user?.name.split(' ')[0]}!
                    </h1>
                    <p className="mt-4 max-w-lg text-lg text-slate-300">
                        Manage your parking reservations, add new vehicles, and find the perfect spot for your next trip.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Your Reservations</h2>
                <Link to="/book" className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
                    Book New Slot
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-12 text-slate-500">Loading your reservations...</div>
            ) : reservations.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center shadow-sm">
                    <div className="mx-auto w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                        <Car className="w-12 h-12 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">No reservations yet</h3>
                    <p className="mt-2 text-slate-500 max-w-sm mx-auto">You haven't booked any parking slots yet. Ready to find your spot?</p>
                    <Link to="/book" className="mt-8 inline-block bg-indigo-600 text-white font-medium px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                        Find a Parking Slot
                    </Link>
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {reservations.map(res => (
                        <div key={res.reservation_id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-indigo-50 text-indigo-700 text-sm font-bold px-3 py-1 rounded-full flex items-center gap-1">
                                        <MapPin className="w-4 h-4"/> {res.slot_number}
                                    </div>
                                    <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase ${
                                        res.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                                        res.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                        {res.status}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1">{res.location}</h3>
                                <p className="text-slate-500 text-sm mb-6">Floor: {res.floor}</p>
                                
                                <div className="space-y-3">
                                    <div className="flex items-center text-slate-600 text-sm gap-3">
                                        <Calendar className="w-5 h-5 text-slate-400" />
                                        <span>{new Date(res.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div className="flex items-center text-slate-600 text-sm gap-3">
                                        <Clock className="w-5 h-5 text-slate-400" />
                                        <span>{res.start_time} - {res.end_time}</span>
                                    </div>
                                    <div className="flex items-center text-slate-600 text-sm gap-3">
                                        <Car className="w-5 h-5 text-slate-400" />
                                        <span className="font-mono">{res.license_plate}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
