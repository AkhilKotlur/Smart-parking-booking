import React, { useState, useEffect } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Car, Bike, Plus } from 'lucide-react';

export default function VehicleManagement() {
    const { user } = useAuth();
    const userId = user?.user_id;
    const [vehicles, setVehicles] = useState([]);
    const [licensePlate, setLicensePlate] = useState('');
    const [model, setModel] = useState('');
    const [type, setType] = useState('Car');

    const loadVehicles = () => {
        api.get(`/vehicles/${userId}`).then(res => setVehicles(res.data)).catch(console.error);
    };

    useEffect(() => { loadVehicles(); }, [userId]);

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/vehicles', { user_id: userId, license_plate: licensePlate, model, type });
            setLicensePlate('');
            setModel('');
            setType('Car');
            loadVehicles();
        } catch (error) {
            alert(error.response?.data?.error || 'Error adding vehicle');
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="relative rounded-3xl overflow-hidden bg-indigo-900 shadow-xl h-64">
                <img src="/images/hero_vehicles.png" alt="Vehicles" className="w-full h-full object-cover opacity-60 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white">My Garage</h1>
                    <p className="mt-2 text-indigo-100">Register your cars and bikes for easy booking.</p>
                </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-1">
                    <form onSubmit={handleAdd} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-5 sticky top-24">
                        <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2"><Plus className="w-5 h-5 text-indigo-500"/> Add Vehicle</h2>
                        
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Vehicle Type</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" onClick={() => setType('Car')} 
                                    className={`py-2 px-3 border rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors ${type === 'Car' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                                    <Car className="w-4 h-4"/> Car
                                </button>
                                <button type="button" onClick={() => setType('Bike')} 
                                    className={`py-2 px-3 border rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-colors ${type === 'Bike' ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
                                    <Bike className="w-4 h-4"/> Bike
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">License Plate</label>
                            <input required placeholder="e.g. ABC-1234" value={licensePlate} onChange={e => setLicensePlate(e.target.value)}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Model (Optional)</label>
                            <input placeholder="e.g. Honda Civic" value={model} onChange={e => setModel(e.target.value)}
                                className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                        </div>

                        <button type="submit" className="mt-2 bg-indigo-600 text-white font-medium px-4 py-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
                            Save Vehicle
                        </button>
                    </form>
                </div>

                <div className="md:col-span-2 space-y-4">
                    <h2 className="font-bold text-slate-900 text-lg px-1">Registered Vehicles</h2>
                    {vehicles.length === 0 ? (
                        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 border-dashed">
                            <p className="text-slate-500">No vehicles registered yet.</p>
                        </div>
                    ) : (
                        vehicles.map(v => (
                            <div key={v.vehicle_id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4 hover:border-indigo-200 transition-colors">
                                <div className="p-4 bg-slate-50 rounded-full text-indigo-500">
                                    {v.type === 'Bike' ? <Bike className="w-6 h-6" /> : <Car className="w-6 h-6" />}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-slate-900 font-mono text-lg">{v.license_plate}</h3>
                                        <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs font-medium rounded">{v.type || 'Car'}</span>
                                    </div>
                                    <p className="text-slate-500 text-sm mt-0.5">{v.model || 'Unknown Model'}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
