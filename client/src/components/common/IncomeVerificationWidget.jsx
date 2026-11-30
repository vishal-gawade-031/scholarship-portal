import React, { useState } from 'react';
import api from '../../services/api';
import {
  ShieldCheck,
  Upload,
  Search,
  CheckCircle2,
  AlertCircle,
  FileCheck,
  Loader2,
} from 'lucide-react';

/**
 * Reusable automatic income & ST caste verification widget.
 * Supports Revenue Department (RD) number lookup or certificate upload.
 */
export default function IncomeVerificationWidget({
  annualIncome = 0,
  rdNumber = '',
  certificateNo = '',
  verificationMethod = 'Pending',
  incomeVerified = false,
  endpoint = '/scholarships/verify-income',
  onVerified,
}) {
  const [mode, setMode] = useState(verificationMethod === 'Certificate Upload' ? 'upload' : 'rd');
  const [rdInput, setRdInput] = useState(rdNumber || '');
  const [file, setFile] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleVerifyRd = async (sampleRd = null) => {
    const targetRd = (sampleRd ?? rdInput).trim();
    if (!targetRd) {
      setError('Please enter your Revenue Department (RD) Certificate Number.');
      return;
    }
    if (sampleRd) setRdInput(sampleRd);
    setError('');
    setStatusMsg('');
    setIsVerifying(true);
    try {
      const res = await api.post(endpoint, { rdNumber: targetRd });
      const v = res.data.verification;
      setStatusMsg(`Verified from ${v.verificationSource}`);
      onVerified?.(v);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not verify RD Number.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleUploadVerify = async () => {
    if (!file) {
      setError('Please select your Income & ST Caste Certificate (PDF, JPG, or PNG).');
      return;
    }
    setError('');
    setStatusMsg('');
    setIsVerifying(true);
    try {
      const fd = new FormData();
      fd.append('certificate', file);
      const res = await api.post(endpoint, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const v = res.data.verification;
      setStatusMsg(`Auto-extracted & verified from ${v.fileName}`);
      onVerified?.(v);
    } catch (err) {
      setError(err.response?.data?.message || 'Certificate verification failed.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-[#0b2545]" />
          <span className="font-bold text-[#0b2545]">
            Automatic Income & ST Certificate Verification
          </span>
        </div>

        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode('rd');
              setError('');
            }}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              mode === 'rd' ? 'bg-[#0b2545] text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Enter RD Number
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('upload');
              setError('');
            }}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              mode === 'upload' ? 'bg-[#0b2545] text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Upload Certificate
          </button>
        </div>
      </div>

      {mode === 'rd' ? (
        <div className="space-y-2.5">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Enter Revenue Dept. RD Number (e.g. RD-MP-2026-11029)"
              value={rdInput}
              onChange={(e) => setRdInput(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono text-slate-800 focus:ring-2 focus:ring-[#0b2545] focus:outline-none"
            />
            <button
              type="button"
              disabled={isVerifying}
              onClick={() => handleVerifyRd()}
              className="px-4 py-2.5 rounded-xl bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold flex items-center justify-center space-x-1.5 disabled:opacity-60"
            >
              {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              <span>{isVerifying ? 'Fetching...' : 'Fetch Income'}</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
            <span>Sample RD Numbers:</span>
            {['RD-MP-2026-11029', 'RD-MP-2026-22410', 'RD-KA-2026-44521'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => handleVerifyRd(sample)}
                className="px-2 py-0.5 rounded bg-white border border-slate-300 hover:border-[#0b2545] font-mono text-[#0b2545] font-semibold"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700"
          />
          <button
            type="button"
            disabled={isVerifying}
            onClick={handleUploadVerify}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center justify-center space-x-1.5 disabled:opacity-60"
          >
            {isVerifying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>{isVerifying ? 'Extracting...' : 'Verify Certificate'}</span>
          </button>
        </div>
      )}

      {error && (
        <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center space-x-2 text-[11px]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {incomeVerified && annualIncome > 0 ? (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <div>
              <p className="font-bold text-emerald-950">
                Auto-Verified Annual Income: ₹{Number(annualIncome).toLocaleString('en-IN')}
              </p>
              <p className="text-[11px] text-emerald-800">
                {statusMsg || `Verified via ${verificationMethod}`}
                {(rdNumber || certificateNo) ? ` • Ref: ${rdNumber || certificateNo}` : ''}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white font-bold text-[10px] flex items-center space-x-1">
            <FileCheck className="w-3 h-3" />
            <span>ST & Income Verified</span>
          </span>
        </div>
      ) : (
        <p className="text-[11px] text-slate-500">
          Manual income entry is disabled. Fetch your verified family income automatically using your RD Number or Certificate upload.
        </p>
      )}
    </div>
  );
}
