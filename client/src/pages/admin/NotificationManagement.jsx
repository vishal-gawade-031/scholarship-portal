import React, { useState } from 'react';
import api from '../../services/api';
import { Bell, Send, CheckCircle2, AlertCircle, Users, ShieldCheck } from 'lucide-react';

export default function NotificationManagement() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetRole, setTargetRole] = useState('all');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleBroadcast = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setError('');
    setSuccess('');
    try {
      const res = await api.post('/notifications/broadcast', {
        title,
        message,
        targetRole,
      });
      setSuccess(res.data.message || 'Announcement broadcasted successfully!');
      setTitle('');
      setMessage('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to broadcast announcement.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Portal Circulars
        </span>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
          Notification & Circular Broadcast Desk
        </h1>
        <p className="text-xs text-slate-500">
          Transmit state advisories, deadline extensions, and compliance notifications to registered stakeholders.
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-300 text-rose-900 rounded-2xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <AlertCircle className="w-5 h-5 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      {/* Broadcast Form Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm space-y-6">
        <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
          <Bell className="w-5 h-5 text-amber-600" />
          <span>Dispatch New Official Circular</span>
        </h3>

        <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Target Stakeholder Audience <span className="text-rose-500">*</span>
            </label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none bg-white font-medium"
            >
              <option value="all">All Portal Users (Students + Verification Officers)</option>
              <option value="student">Scheduled Tribe Students Only</option>
              <option value="institute_officer">College / Institute Nodal Officers Only</option>
              <option value="district_officer">District Welfare Officers Only</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Circular / Notification Subject <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Deadline Extension for AY 2026-27 Post-Matric Applications"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Notification Message Content <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={5}
              required
              placeholder="Provide comprehensive details, official order numbers, and instructions..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSending}
            className="w-full bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold py-3 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Transmitting Broadcast...' : 'Broadcast State Circular'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
