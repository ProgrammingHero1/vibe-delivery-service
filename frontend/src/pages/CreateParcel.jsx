import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';

export default function CreateParcel() {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || !token) {
      navigate('/login', { replace: true, state: { from: '/create-parcel' } });
    }
  }, [user, token, navigate]);

  const [pickupAddress, setPickupAddress] = useState('');
  const [dropoffAddress, setDropoffAddress] = useState('');
  const [distanceKm, setDistanceKm] = useState(5);
  const [weightKg, setWeightKg] = useState(2);
  const [speed, setSpeed] = useState('standard');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [breakdown, setBreakdown] = useState(null);
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setBreakdown(null);
    if (!pickupAddress || !dropoffAddress) {
      setError('Please provide pickup and dropoff addresses.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/parcels', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ pickupAddress, dropoffAddress, distanceKm, weightKg, speed, description })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Failed to create parcel');
      }
      const data = await res.json();
      setBreakdown(data.breakdown);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card shadow">
        <div className="card-body">
          <h3 className="card-title">Create a Parcel</h3>
          <form onSubmit={onSubmit} className="grid gap-3">
            <input value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} className="input input-bordered" placeholder="Pickup address" required />
            <input value={dropoffAddress} onChange={(e) => setDropoffAddress(e.target.value)} className="input input-bordered" placeholder="Dropoff address" required />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" min="0" step="0.1" value={distanceKm} onChange={(e) => setDistanceKm(e.target.value)} className="input input-bordered" placeholder="Distance (km)" required />
              <input type="number" min="0" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className="input input-bordered" placeholder="Weight (kg)" required />
            </div>
            <div className="flex gap-3 items-center">
              <label className="text-sm">Speed</label>
              <select value={speed} onChange={(e) => setSpeed(e.target.value)} className="select select-bordered w-auto">
                <option value="standard">Standard</option>
                <option value="express">Express (faster)</option>
              </select>
            </div>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="textarea textarea-bordered" placeholder="Notes, package description (optional)" />
            {error && <div className="text-error text-sm">{error}</div>}
            <div className="flex justify-end">
              <button className="btn btn-primary" disabled={loading}>{loading ? 'Submitting…' : 'Get Price'}</button>
            </div>
          </form>
        </div>
      </motion.div>

      {breakdown && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card bg-base-100 shadow-md">
          <div className="card-body">
            <h4 className="font-semibold">Estimated price</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>Base</div><div className="text-right">${breakdown.base.toFixed(2)}</div>
              <div>Distance charge</div><div className="text-right">${breakdown.distanceCharge.toFixed(2)}</div>
              <div>Weight surcharge</div><div className="text-right">${breakdown.weightSurcharge.toFixed(2)}</div>
              <div>Speed multiplier</div><div className="text-right">x{breakdown.speedMultiplier}</div>
              <div>Subtotal</div><div className="text-right">${breakdown.subtotal.toFixed(2)}</div>
              <div>Fuel surcharge (5%)</div><div className="text-right">${breakdown.fuelSurcharge.toFixed(2)}</div>
              <div>Service fee (2%)</div><div className="text-right">${breakdown.serviceFee.toFixed(2)}</div>
              <div className="font-bold">Total</div><div className="font-bold text-right">${breakdown.total.toFixed(2)}</div>
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              <button className="btn btn-primary">Confirm & Create</button>
              <button className="btn btn-ghost" onClick={() => setBreakdown(null)}>Edit</button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
