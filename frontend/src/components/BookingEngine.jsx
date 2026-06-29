import React, { useState, useEffect } from 'react';
import api from '../api';
import CheckoutModal from './CheckoutModal';
import { useAuth } from '../context/AuthContext';
import { Search } from 'lucide-react';

export default function BookingEngine() {
    const { user } = useAuth();
    const userId = user?.user_id;
    const [lots, setLots] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [searchParams, setSearchParams] = useState({ lotId: '', date: '', startTime: '', endTime: '' });
    const [slots, setSlots] = useState([]);
    const [slotFilter, setSlotFilter] = useState('All');
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [selectedVehicleId, setSelectedVehicleId] = useState('');
    const [showCheckout, setShowCheckout] = useState(false);
    const [reservationId, setReservationId] = useState(null);
    const [bookingAmount, setBookingAmount] = useState(0);

    useEffect(() => {
        api.get('/lots').then(res => setLots(res.data)).catch(console.error);
        api.get(`/vehicles/${userId}`).then(res => {
            setVehicles(res.data);
            if(res.data.length > 0) setSelectedVehicleId(res.data[0].vehicle_id);
        }).catch(console.error);
    }, [userId]);

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const res = await api.get('/slots', { params: searchParams });
            setSlots(res.data);
            setSelectedSlot(null);
        } catch (error) {
            console.error(error);
        }
    };

    const handleBook = async () => {
        if (!selectedSlot || !selectedVehicleId) return alert('Select a slot and a vehicle');
        
        const vehicle = vehicles.find(v => v.vehicle_id === parseInt(selectedVehicleId));
        if (vehicle && selectedSlot.type && vehicle.type && vehicle.type !== selectedSlot.type) {
            return alert(`Type mismatch! You are trying to park a ${vehicle.type} in a ${selectedSlot.type} slot.`);
        }

        const start = new Date(`1970-01-01T${searchParams.startTime}:00`);
        const end = new Date(`1970-01-01T${searchParams.endTime}:00`);
        const diffMs = end - start;
        if (diffMs <= 0) return alert('Invalid time range. End time must be after start time.');
        
        const hours = diffMs / (1000 * 60 * 60);
        const calculatedAmount = hours * (selectedSlot.type === 'Bike' ? 10 : 30);

        try {
            const res = await api.post('/reservations', {
                request_id: `REQ-${Date.now()}`,
                user_id: userId,
                slot_id: selectedSlot.slot_id,
                vehicle_id: selectedVehicleId,
                date: searchParams.date,
                start_time: searchParams.startTime,
                end_time: searchParams.endTime
            });
            setReservationId(res.data.reservationId);
            setBookingAmount(calculatedAmount);
            setShowCheckout(true);
        } catch (error) {
            alert(error.response?.data?.error || 'Booking failed');
        }
    };

    const filteredSlots = slots.filter(slot => slotFilter === 'All' || slot.type === slotFilter);

    return (
        <div className="space-y-8 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold text-slate-900">Book a Parking Slot</h1>
            
            <form onSubmit={handleSearch} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Parking Lot</label>
                    <select required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                        onChange={e => setSearchParams({...searchParams, lotId: e.target.value})}>
                        <option value="">Select Lot</option>
                        {lots.map(l => <option key={l.lot_id} value={l.lot_id}>{l.location}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                    <input type="date" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                        onChange={e => setSearchParams({...searchParams, date: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Start Time</label>
                    <input type="time" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                        onChange={e => setSearchParams({...searchParams, startTime: e.target.value})} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                    <input type="time" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                        onChange={e => setSearchParams({...searchParams, endTime: e.target.value})} />
                </div>
                <button type="submit" className="bg-indigo-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                    <Search className="w-4 h-4"/> Search
                </button>
            </form>

            {slots.length > 0 && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <h2 className="font-semibold text-slate-800">Available Slots</h2>
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            <button onClick={() => setSlotFilter('All')} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${slotFilter === 'All' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}>All</button>
                            <button onClick={() => setSlotFilter('Car')} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${slotFilter === 'Car' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}>Cars</button>
                            <button onClick={() => setSlotFilter('Bike')} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${slotFilter === 'Bike' ? 'bg-white shadow-sm text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}>Bikes</button>
                        </div>
                    </div>
                    
                    {filteredSlots.length === 0 ? (
                        <div className="text-center py-8 text-slate-500">No {slotFilter} slots available for this time.</div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {filteredSlots.map(slot => (
                                <button key={slot.slot_id}
                                    onClick={() => setSelectedSlot(slot)}
                                    className={`p-4 border-2 rounded-xl text-center transition-all ${
                                        selectedSlot?.slot_id === slot.slot_id 
                                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                                        : 'border-slate-200 hover:border-indigo-300 text-slate-600'
                                    }`}>
                                    <div className="font-bold text-lg">{slot.slot_number}</div>
                                    <div className="text-xs">{slot.floor} • {slot.type}</div>
                                </button>
                            ))}
                        </div>
                    )}
                    
                    {selectedSlot && (
                        <div className="pt-6 border-t border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 p-4 rounded-xl">
                            <div className="flex-1 w-full md:w-auto">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Select Vehicle to Park</label>
                                <select className="w-full md:w-64 px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                                    value={selectedVehicleId} onChange={e => setSelectedVehicleId(e.target.value)}>
                                    <option value="">Select a vehicle</option>
                                    {vehicles.map(v => <option key={v.vehicle_id} value={v.vehicle_id}>{v.license_plate} ({v.type || 'Car'})</option>)}
                                </select>
                            </div>
                            <button onClick={handleBook} className="bg-emerald-600 text-white font-medium px-8 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors w-full md:w-auto">
                                Proceed to Book
                            </button>
                        </div>
                    )}
                </div>
            )}

            {showCheckout && (
                <CheckoutModal 
                    reservationId={reservationId} 
                    amount={bookingAmount}
                    onClose={() => { setShowCheckout(false); setSlots([]); }} 
                />
            )}
        </div>
    );
}
