import React, { useState } from 'react';
import api from '../api';
import { CreditCard, CheckCircle2 } from 'lucide-react';

export default function CheckoutModal({ reservationId, amount, onClose }) {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false); 

    const handlePayment = async () => {
        setLoading(true);
        try {
            await api.post('/payments', {
                reservation_id: reservationId,
                amount: amount,
                method: 'Credit Card'
            });
            setSuccess(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (error) {
            alert('Payment failed');
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 overflow-hidden">
                {success ? (
                    <div className="text-center py-8 space-y-4">
                        <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                        <h2 className="text-2xl font-bold text-slate-900">Payment Successful!</h2>
                        <p className="text-slate-500">Your reservation is confirmed.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="text-center space-y-2">
                            <h2 className="text-xl font-bold text-slate-900">Complete Payment</h2>
                            <p className="text-slate-500">Total Amount to Pay</p>
                            <div className="text-4xl font-black text-indigo-600">₹{amount.toFixed(2)}</div>
                        </div>
                        
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <div className="flex items-center gap-3 text-sm text-slate-700 mb-2">
                                <CreditCard className="w-5 h-5 text-slate-400" /> Pay with Mock Card
                            </div>
                            <button 
                                onClick={handlePayment} 
                                disabled={loading}
                                className="w-full bg-indigo-600 text-white font-medium py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 mt-4">
                                {loading ? 'Processing...' : 'Pay Now'}
                            </button>
                            <button 
                                onClick={onClose} 
                                disabled={loading}
                                className="w-full text-slate-500 font-medium py-2 rounded-lg hover:text-slate-700 transition-colors mt-2">
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
