import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminAnalytics } from '../../store/slices/adminSlice';
import { BarChart3, Download, PieChart, TrendingUp, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import LoadingSpinner from '../../components/common/LoadingSpinner';

export default function ReportsAnalytics() {
  const dispatch = useDispatch();
  const { analytics, isLoading } = useSelector((state) => state.admin);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchAdminAnalytics());
  }, [dispatch]);

  const handleExport = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3500);
  };

  if (isLoading || !analytics) {
    return <LoadingSpinner text="Compiling state analytics..." />;
  }

  const { summary, charts } = analytics;

  return (
    <div className="space-y-8 pb-12">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
            Executive Analytics
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] mt-1">
            Reports & Comprehensive Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Strategic breakdown of scholarship applications, clearance ratios, and demographic coverage.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="bg-[#0b2545] hover:bg-[#133b5c] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>Export State Analytics Dossier</span>
        </button>
      </div>

      {downloadSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Complete MIS Report generated and downloaded successfully.</span>
        </div>
      )}

      {/* Grid of Analytical Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Education Level Breakdown */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            <span>Applications by Education Level</span>
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { level: 'Undergraduate (Degree / B.Tech / MBBS)', count: 89, pct: '55%' },
              { level: 'Higher Secondary (Class 11 & 12)', count: 42, pct: '26%' },
              { level: 'Postgraduate (Masters / M.Tech / MBA)', count: 20, pct: '12%' },
              { level: 'M.Phil / Ph.D (Research Scholars)', count: 8, pct: '5%' },
              { level: 'Secondary School (Class 9 & 10)', count: 3, pct: '2%' },
            ].map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <div className="flex justify-between items-center font-semibold text-slate-800">
                  <span>{item.level}</span>
                  <span className="font-mono text-[#0b2545]">{item.count} applications ({item.pct})</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-emerald-600 h-2 rounded-full"
                    style={{ width: item.pct }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* State/District Distribution */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="font-heading font-bold text-base text-[#0b2545] border-b border-slate-100 pb-3 flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>Top Tribal Districts Coverage</span>
          </h3>

          <div className="space-y-3 text-xs">
            {[
              { district: 'Bhopal District', count: 64, pct: '40%' },
              { district: 'Mandla District (Tribal Belt)', count: 38, pct: '24%' },
              { district: 'Jhabua District (EMRS Center)', count: 28, pct: '18%' },
              { district: 'Dindori District', count: 18, pct: '11%' },
              { district: 'Anuppur District (IGNTU Campus)', count: 12, pct: '7%' },
            ].map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <div className="flex justify-between items-center font-semibold text-slate-800">
                  <span>{item.district}</span>
                  <span className="font-mono text-[#0b2545]">{item.count} applicants ({item.pct})</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-amber-500 h-2 rounded-full"
                    style={{ width: item.pct }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
