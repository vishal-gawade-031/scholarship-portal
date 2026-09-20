import React from 'react';

const statusStyles = {
  Draft: 'bg-slate-100 text-slate-700 border-slate-300',
  Submitted: 'bg-blue-50 text-blue-700 border-blue-200',
  'Under Institute Verification': 'bg-amber-50 text-amber-800 border-amber-300',
  'Institute Verified': 'bg-teal-50 text-teal-800 border-teal-300',
  'Under District Verification': 'bg-purple-50 text-purple-800 border-purple-300',
  'District Verified': 'bg-indigo-50 text-indigo-800 border-indigo-300',
  'Correction Required': 'bg-orange-50 text-orange-800 border-orange-300',
  Approved: 'bg-emerald-50 text-emerald-800 border-emerald-300',
  Rejected: 'bg-rose-50 text-rose-800 border-rose-300',
  'Payment Processing': 'bg-cyan-50 text-cyan-800 border-cyan-300',
  Disbursed: 'bg-green-100 text-green-900 border-green-400 font-semibold',
  Uploaded: 'bg-blue-50 text-blue-700 border-blue-200',
  'Pending Verification': 'bg-amber-50 text-amber-800 border-amber-300',
  Verified: 'bg-emerald-50 text-emerald-800 border-emerald-300',
};

export default function StatusBadge({ status, className = '' }) {
  const currentStyle = statusStyles[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${currentStyle} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-70"></span>
      {status}
    </span>
  );
}
