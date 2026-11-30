import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../../services/api';
import {
  CreditCard,
  Printer,
  ShieldCheck,
  Building,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function PaymentStatus() {
  const { user } = useSelector((state) => state.auth);
  const [disbursements, setDisbursements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPayments = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/applications/payments/my');
        setDisbursements(res.data.payments || []);
      } catch (err) {
        console.error(err);
        setDisbursements([]);
      } finally {
        setIsLoading(false);
      }
    };
    if (user?._id) {
      loadPayments();
    }
  }, [user?._id]);

  const totalDisbursed = disbursements
    .filter((p) => p.status === 'Success')
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const totalProcessing = disbursements
    .filter((p) => p.status === 'Processing' || p.status === 'Initiated')
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const maskAccount = (acc = '') =>
    acc.length > 4 ? `XXXX-XXXX-${acc.slice(-4)}` : acc || 'Not Linked';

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
            Public Financial Management System (PFMS) records for {user?.name}.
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
            ₹{totalDisbursed.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-emerald-700 font-medium">Credited via PFMS DBT</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-1">
          <span className="text-xs text-slate-500 font-medium">Sanctioned & In-Queue</span>
          <p className="text-2xl font-heading font-extrabold text-amber-700 font-mono">
            ₹{totalProcessing.toLocaleString('en-IN')}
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

      {isLoading ? (
        <LoadingSpinner text="Loading your PFMS disbursement records..." />
      ) : disbursements.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3 shadow-sm">
          <CreditCard className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-heading font-bold text-base text-slate-700">
            No Disbursement Records Yet
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Once your submitted ST scholarship application passes Institute and District Officer verification, your PFMS DBT transaction will appear here.
          </p>
          <Link
            to="/student/applications"
            className="inline-block text-xs font-bold text-[#0b2545] underline"
          >
            View My Applications →
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {disbursements.map((payment) => (
            <div
              key={payment._id}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    PFMS Transaction Reference
                  </span>
                  <h3 className="font-mono font-extrabold text-base text-[#0b2545]">
                    {payment.pfmsTransactionId}
                  </h3>
                  <p className="text-xs font-semibold text-slate-800 mt-0.5">
                    {payment.scholarship?.name || 'ST Scholarship Scheme'}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-2xl font-heading font-extrabold text-emerald-700 font-mono block">
                    ₹{Number(payment.amount || 0).toLocaleString('en-IN')}
                  </span>
                  <StatusBadge status={payment.status === 'Success' ? 'Disbursed' : 'Payment Processing'} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <div>
                  <span className="text-slate-500 block text-[11px]">Bank Name</span>
                  <span className="font-semibold text-slate-900 flex items-center space-x-1">
                    <Building className="w-3.5 h-3.5 text-slate-400" />
                    <span>{payment.bankName || 'Aadhaar Seeded Bank'}</span>
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Account Number</span>
                  <span className="font-mono font-bold text-slate-900">
                    {maskAccount(payment.bankAccountNumber)}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">IFSC Code</span>
                  <span className="font-mono font-semibold text-slate-900">{payment.ifscCode}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px]">Application / Cycle</span>
                  <span className="font-mono font-semibold text-slate-900">
                    {payment.application?.applicationNumber || payment.academicYear}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <span className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{payment.remarks}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {new Date(payment.disbursementDate).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
