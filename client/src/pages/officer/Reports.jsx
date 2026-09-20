import React, { useState } from 'react';
import { BarChart3, Download, Filter, Building, Award, CheckCircle2, FileText } from 'lucide-react';

export default function OfficerReports() {
  const [reportType, setReportType] = useState('scheme');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const schemeReports = [
    { scheme: 'Pre-Matric Scholarship for ST Students', received: 48, verified: 42, pending: 4, rejected: 2, amount: '₹1,89,000' },
    { scheme: 'Post-Matric Scholarship for ST Students', received: 142, verified: 128, pending: 11, rejected: 3, amount: '₹69,12,000' },
    { scheme: 'Top Class Education Scholarship for ST', received: 34, verified: 32, pending: 1, rejected: 1, amount: '₹70,40,000' },
    { scheme: 'National Fellowship for ST Students (NFST)', received: 18, verified: 15, pending: 2, rejected: 1, amount: '₹68,40,000' },
    { scheme: 'National Overseas Scholarship for ST (NOS)', received: 6, verified: 5, pending: 1, rejected: 0, amount: '₹92,50,000' },
  ];

  const institutionReports = [
    { name: 'MANIT Bhopal', code: 'AISHE-U-0284', applications: 98, verified: 92, rate: '93.8%' },
    { name: 'Govt Autonomous Tribal Degree College Mandla', code: 'AISHE-C-33821', applications: 74, verified: 68, rate: '91.8%' },
    { name: 'Indira Gandhi National Tribal University (IGNTU)', code: 'AISHE-U-0271', applications: 52, verified: 48, rate: '92.3%' },
    { name: 'Eklavya Model Residential School (EMRS) Jhabua', code: 'DISE-23240100101', applications: 24, verified: 22, rate: '91.6%' },
  ];

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Verification Metrics & MIS
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Verification Scrutiny Reports
          </h1>
          <p className="text-xs text-slate-500">
            Scheme-wise and institution-wise clearance statistics for official state reporting.
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>Export MIS Report (CSV / PDF)</span>
        </button>
      </div>

      {downloadSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Official MIS Scrutiny Report generated and downloaded successfully.</span>
        </div>
      )}

      {/* Report Toggle */}
      <div className="flex space-x-2 border-b border-slate-200 pb-3 text-xs">
        <button
          onClick={() => setReportType('scheme')}
          className={`px-4 py-2 rounded-xl font-bold transition-all ${
            reportType === 'scheme' ? 'bg-[#0b2545] text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Scheme-Wise Summary
        </button>
        <button
          onClick={() => setReportType('institution')}
          className={`px-4 py-2 rounded-xl font-bold transition-all ${
            reportType === 'institution' ? 'bg-[#0b2545] text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Institution-Wise Clearance
        </button>
      </div>

      {/* Scheme Table */}
      {reportType === 'scheme' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-heading font-bold text-base text-[#0b2545]">
              Tribal Scholarship Scheme Clearance Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Scholarship Scheme</th>
                  <th className="p-4">Total Dossiers</th>
                  <th className="p-4">Endorsed</th>
                  <th className="p-4">Pending</th>
                  <th className="p-4">Rejected</th>
                  <th className="p-4 text-right">Total Financial Outlay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {schemeReports.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="p-4 font-bold text-slate-900">{row.scheme}</td>
                    <td className="p-4 font-mono font-semibold">{row.received}</td>
                    <td className="p-4 font-mono font-bold text-emerald-700">{row.verified}</td>
                    <td className="p-4 font-mono font-bold text-amber-700">{row.pending}</td>
                    <td className="p-4 font-mono font-bold text-rose-700">{row.rejected}</td>
                    <td className="p-4 font-mono font-bold text-slate-900 text-right">{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Institution Table */}
      {reportType === 'institution' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-heading font-bold text-base text-[#0b2545]">
              College & School Verification Performance
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Institution Name</th>
                  <th className="p-4">AISHE / DISE Code</th>
                  <th className="p-4">Applications Scrutinized</th>
                  <th className="p-4">Approved</th>
                  <th className="p-4 text-right">Clearance Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {institutionReports.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="p-4 font-bold text-slate-900">{row.name}</td>
                    <td className="p-4 font-mono text-slate-500">{row.code}</td>
                    <td className="p-4 font-mono font-semibold">{row.applications}</td>
                    <td className="p-4 font-mono font-bold text-emerald-700">{row.verified}</td>
                    <td className="p-4 font-mono font-bold text-emerald-800 text-right">{row.rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
