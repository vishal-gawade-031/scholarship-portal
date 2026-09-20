import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { Settings, Save, CheckCircle2, ShieldCheck, Database, Calendar } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function SystemSettings() {
  const [settings, setSettings] = useState({
    activeAcademicYear: '2026-2027',
    portalStatus: 'Open',
    applicationDeadline: '2026-11-30',
    grievanceRedressalDays: 7,
    directBenefitTransferMode: 'Aadhaar Enabled Payment Bridge (ABPS)',
    smsAlertsActive: true,
    autoVerifyAadhaar: true,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await api.get('/admin/settings');
        if (res.data.settings) {
          setSettings(res.data.settings);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await api.put('/admin/settings', settings);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3500);
    } catch (err) {
      alert('Failed to save settings.');
    }
  };

  if (isLoading) {
    return <LoadingSpinner text="Loading system parameters..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Core Portal Configuration
        </span>
        <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
          System Settings & Global Parameters
        </h1>
        <p className="text-xs text-slate-500">
          Govern central academic years, DBT settlement modes, and portal application intake states.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>System configuration updated successfully.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-amber-600" />
            <span>Academic Cycle & Intake Windows</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Active Academic Year
              </label>
              <input
                type="text"
                required
                value={settings.activeAcademicYear}
                onChange={(e) => setSettings({ ...settings, activeAcademicYear: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Portal Application Intake State
              </label>
              <select
                value={settings.portalStatus}
                onChange={(e) => setSettings({ ...settings, portalStatus: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white font-medium"
              >
                <option value="Open">Open (Accepting New Applications)</option>
                <option value="Closed">Closed for Scrutiny Only</option>
                <option value="Maintenance">Maintenance Mode</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Global State Application Deadline
              </label>
              <input
                type="date"
                required
                value={settings.applicationDeadline}
                onChange={(e) => setSettings({ ...settings, applicationDeadline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Grievance Redressal Turnaround (Days)
              </label>
              <input
                type="number"
                min="1"
                max="30"
                required
                value={settings.grievanceRedressalDays}
                onChange={(e) =>
                  setSettings({ ...settings, grievanceRedressalDays: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-mono"
              />
            </div>
          </div>
        </div>

        {/* DBT & Security */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Direct Benefit Transfer (DBT) & Verification Controls</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Disbursement Settlement Channel
              </label>
              <input
                type="text"
                disabled
                value={settings.directBenefitTransferMode}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-slate-600"
              />
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <input
                type="checkbox"
                id="smsAlerts"
                checked={settings.smsAlertsActive}
                onChange={(e) => setSettings({ ...settings, smsAlertsActive: e.target.checked })}
                className="w-4 h-4 text-[#0b2545] rounded"
              />
              <label htmlFor="smsAlerts" className="font-medium text-slate-700 cursor-pointer">
                Enable Instant SMS Gateway Alerts to Students on Status Changes
              </label>
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="autoAadhaar"
                checked={settings.autoVerifyAadhaar}
                onChange={(e) => setSettings({ ...settings, autoVerifyAadhaar: e.target.checked })}
                className="w-4 h-4 text-[#0b2545] rounded"
              />
              <label htmlFor="autoAadhaar" className="font-medium text-slate-700 cursor-pointer">
                Validate UIDAI Aadhaar Vault Connection in Real-Time
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-8 py-3 rounded-xl transition-all shadow-md text-xs flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration Parameters</span>
          </button>
        </div>
      </form>
    </div>
  );
}
