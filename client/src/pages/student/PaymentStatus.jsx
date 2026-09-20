import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Printer,
  ShieldCheck,
  Building,
  ArrowRight,
  IndianRupee,
  FileCheck,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export default function PaymentStatus() {
  const disbursements = [
    {
      id: 'PFMS-ST-2026-884910',
      schemeName: 'Top Class Education Scholarship for ST Students',
      academicYear: '2025-2026',
      amount: 220000,
      bankName: 'State Bank of India',
      accountMasked: 'XXXX-XXXX-2831',
      ifscCode: 'SBIN0001608',
      disbursementDate: '2026-08-10',
      status: 'Success',
      utr: 'UTR998821049281',
      remarks: 'Direct Benefit Transfer (DBT) credited via PFMS ABPS',
    },
    {
      id: 'PFMS-ST-2026-102941',
      schemeName: 'Post-Matric Scholarship for ST Students',
      academicYear: '2026-2027',
      amount: 54000,
      bankName: 'State Bank of India',
      accountMasked: 'XXXX-XXXX-2831',
      ifscCode: 'SBIN0001608',
      disbursementDate: 'Expected by 2026-10-15',
      status: 'Processing',
      utr: 'Sanction Batch #4810',
      remarks: 'Sanction order approved; funds queuing at State Treasury for DBT transfer',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            Direct Benefit Transfer (DBT) Desk
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Payment & Disbursement Ledger
          </h1>
          <p className="text-xs text-slate-500">
            Public Financial Management System (PFMS) electronic fund transfer records.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center space-x-1.5 shadow-xs"
        >
          <Printer className="w-4 h-4" />
          <span>Print Payment Receipt</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-medium">Total Grant Disbursed</span>
          <p className="text-2xl font-heading font-extrabold text-emerald-700 font-mono">
            ₹2,20,000
          </p>
          <p className="text-[11px] text-emerald-700 font-medium">Credited to SBI Account</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-medium">Sanctioned & In-Queue</span>
          <p className="text-2xl font-heading font-extrabold text-amber-700 font-mono">
            ₹54,000
          </p>
          <p className="text-[11px] text-amber-700 font-medium">Under Treasury Processing</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-medium">DBT Routing Channel</span>
          <p className="text-base font-heading font-bold text-[#0b2545]">
            Aadhaar Payment Bridge
          </p>
          <p className="text-[11px] text-slate-500">NPCI Mandate Active</p>
        </div>
      </div>

      {/* Disbursement Cards */}
      <div className="space-y-6">
        {disbursements.map((payment) => (
          <div
            key={payment.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  PFMS Transaction Reference
                </span>
                <h3 className="font-mono font-extrabold text-base text-[#0b2545]">
                  {payment.id}
                </h3>
                <p className="text-xs font-semibold text-slate-800 mt-0.5">
                  {payment.schemeName}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-2xl font-heading font-extrabold text-emerald-700 font-mono block">
                  ₹{payment.amount.toLocaleString('en-IN')}
                </span>
                <span
                  className={`inline-block mt-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    payment.status === 'Success'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-amber-50 text-amber-800 border-amber-300'
                  }`}
                >
                  {payment.status === 'Success' ? 'Credit Confirmed' : 'Processing in Treasury'}
                </span>
              </div>
            </div>

            {/* Bank and Settlement Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block text-[11px]">Bank Name</span>
                <span className="font-bold text-slate-800">{payment.bankName}</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block text-[11px]">Account Number</span>
                <span className="font-mono font-bold text-slate-800">{payment.accountMasked}</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block text-[11px]">Bank IFSC Code</span>
                <span className="font-mono font-bold text-slate-800">{payment.ifscCode}</span>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block text-[11px]">Settlement Date</span>
                <span className="font-semibold text-slate-800">{payment.disbursementDate}</span>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs text-emerald-950">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>UTR Reference:</strong> <span className="font-mono">{payment.utr}</span> ({payment.remarks})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
