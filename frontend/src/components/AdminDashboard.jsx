import React, { useEffect, useState } from 'react';
import api from '../api';
import { Users, FileText, Activity, CreditCard, LayoutDashboard, Trash2 } from 'lucide-react';

export default function AdminDashboard() {
    const [stats, setStats] = useState({});
    const [users, setUsers] = useState([]);
    const [reservations, setReservations] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        api.get('/admin/stats').then(res => setStats(res.data));
        api.get('/admin/users').then(res => setUsers(res.data));
        api.get('/admin/reservations').then(res => setReservations(res.data));
        api.get('/admin/vehicles').then(res => setVehicles(res.data));
    }, []);

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Delete this user?')) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u.user_id !== id));
            setStats({...stats, total_users: stats.total_users - 1});
        } catch (error) { alert('Failed to delete user'); }
    };

    const handleDeleteReservation = async (id) => {
        if (!window.confirm('Delete this reservation?')) return;
        try {
            await api.delete(`/admin/reservations/${id}`);
            setReservations(reservations.filter(r => r.reservation_id !== id));
            setStats({...stats, total_reservations: stats.total_reservations - 1});
        } catch (error) { alert('Failed to delete reservation'); }
    };

    const handleDeleteVehicle = async (id) => {
        if (!window.confirm('Delete this vehicle?')) return;
        try {
            await api.delete(`/admin/vehicles/${id}`);
            setVehicles(vehicles.filter(v => v.vehicle_id !== id));
        } catch (error) { alert('Failed to delete vehicle'); }
    };

    const statCards = [
        { label: 'Total Users', value: stats.total_users, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'Total Reservations', value: stats.total_reservations, icon: FileText, color: 'text-indigo-500', bg: 'bg-indigo-50' },
        { label: 'Total Revenue', value: `₹${stats.total_revenue || 0}`, icon: CreditCard, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    ];

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2"><LayoutDashboard className="w-8 h-8"/> Admin Dashboard</h1>
            
            <div className="flex space-x-4 border-b border-slate-200">
                {['overview', 'users', 'reservations', 'vehicles'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`py-2 px-4 font-medium capitalize transition-colors ${activeTab === tab ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}>
                        {tab}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {statCards.map((s, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                            <div className={`p-4 rounded-xl ${s.bg}`}><s.icon className={`w-8 h-8 ${s.color}`} /></div>
                            <div>
                                <div className="text-sm font-medium text-slate-500">{s.label}</div>
                                <div className="text-2xl font-bold text-slate-900">{s.value || 0}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'users' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                            <tr><th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Registration ID</th><th className="p-4">Action</th></tr>
                        </thead>
                        <tbody>
                            {users.map(u => (
                                <tr key={u.user_id} className="border-b border-slate-50">
                                    <td className="p-4 font-medium text-slate-900">{u.name}</td>
                                    <td className="p-4">{u.email}</td>
                                    <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-medium ${u.role === 'admin' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-800'}`}>{u.role}</span></td>
                                    <td className="p-4 font-mono text-xs">{u.registration_id}</td>
                                    <td className="p-4">
                                        {u.role !== 'admin' && (
                                            <button onClick={() => handleDeleteUser(u.user_id)} className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-colors"><Trash2 className="w-4 h-4"/></button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'reservations' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                            <tr><th className="p-4">User</th><th className="p-4">Lot/Slot</th><th className="p-4">Date/Time</th><th className="p-4">Status</th><th className="p-4">Action</th></tr>
                        </thead>
                        <tbody>
                            {reservations.map(r => (
                                <tr key={r.reservation_id} className="border-b border-slate-50">
                                    <td className="p-4 font-medium text-slate-900">{r.user_name}</td>
                                    <td className="p-4">{r.location} - {r.slot_number} ({r.floor})</td>
                                    <td className="p-4">{new Date(r.date).toLocaleDateString()} {r.start_time} - {r.end_time}</td>
                                    <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-medium ${r.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>{r.status}</span></td>
                                    <td className="p-4">
                                        <button onClick={() => handleDeleteReservation(r.reservation_id)} className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-colors"><Trash2 className="w-4 h-4"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            
            {activeTab === 'vehicles' && (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-800 border-b border-slate-200">
                            <tr><th className="p-4">Owner Name</th><th className="p-4">Owner Email</th><th className="p-4">License Plate</th><th className="p-4">Model</th><th className="p-4">Action</th></tr>
                        </thead>
                        <tbody>
                            {vehicles.map(v => (
                                <tr key={v.vehicle_id} className="border-b border-slate-50">
                                    <td className="p-4 font-medium text-slate-900">{v.user_name}</td>
                                    <td className="p-4">{v.email}</td>
                                    <td className="p-4 font-mono">{v.license_plate}</td>
                                    <td className="p-4">{v.model}</td>
                                    <td className="p-4">
                                        <button onClick={() => handleDeleteVehicle(v.vehicle_id)} className="text-rose-500 hover:text-rose-700 bg-rose-50 p-2 rounded-lg transition-colors"><Trash2 className="w-4 h-4"/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
