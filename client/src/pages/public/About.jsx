import React from 'react';
import { Award, Shield, BookOpen, HeartHandshake, CheckCircle2, Building, Scale } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Institutional Mandate
        </span>
        <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-[#0b2545]">
          About the Integrated Tribal Scholarship System
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Established in alignment with the constitutional commitments of the Government of India under the Ministry of Tribal Affairs to promote educational equity for Scheduled Tribe communities.
        </p>
      </div>

      {/* Constitutional Safeguards Alert */}
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-100/40 to-slate-100 rounded-2xl p-6 border border-amber-300/80 space-y-3">
        <div className="flex items-center space-x-2 text-amber-900 font-bold font-heading text-base">
          <Scale className="w-5 h-5 text-amber-700" />
          <span>Constitutional Foundations (Articles 46 & 275(1))</span>
        </div>
        <p className="text-xs text-slate-700 leading-relaxed">
          Under <strong>Article 46 of the Constitution of India</strong>, the State is enjoined to promote with special care the educational and economic interests of the weaker sections of the people, and in particular, of the Scheduled Castes and the Scheduled Tribes, and shall protect them from social injustice and all forms of exploitation. Furthermore, grants-in-aid under <strong>Article 275(1)</strong> provide mandatory capital for schemes designed to enhance tribal educational infrastructure and scholarship endowments.
        </p>
      </div>

      {/* Core Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0b2545] flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6 text-[#0b2545]" />
          </div>
          <h3 className="font-heading font-bold text-base text-[#0b2545]">Minimizing Educational Dropout</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            By funding secondary education through Pre-Matric grants and higher secondary studies, we ensure transition rates from primary schools to high schools do not lapse due to financial hardship.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
            <Award className="w-6 h-6 text-emerald-700" />
          </div>
          <h3 className="font-heading font-bold text-base text-[#0b2545]">Premier Institutions & Research</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full tuition waivers and living allowances enable ST scholars to compete in IITs, IIMs, NITs, and pursue full-time Ph.D. fellowships through NFST and Masters in QS Top 500 universities abroad through NOS.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center font-bold">
            <Shield className="w-6 h-6 text-purple-700" />
          </div>
          <h3 className="font-heading font-bold text-base text-[#0b2545]">Zero Intermediaries & Direct DBT</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            By eliminating physical paperwork and middlemen, grants are credited directly into Aadhaar-seeded accounts via PFMS, with end-to-end status tracking visible to every applicant.
          </p>
        </div>
      </div>

      {/* Target Tribal Demographic */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-[#0b2545]">
          Enabling Tribal Communities Nationwide
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="font-heading font-bold text-xl text-[#0b2545]">705+</p>
            <p className="text-xs text-slate-500 mt-1">Notified Scheduled Tribes</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="font-heading font-bold text-xl text-[#0b2545]">75</p>
            <p className="text-xs text-slate-500 mt-1">PVTG Communities</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="font-heading font-bold text-xl text-[#0b2545]">10.42 Cr</p>
            <p className="text-xs text-slate-500 mt-1">Tribal Population (Census)</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="font-heading font-bold text-xl text-[#0b2545]">100%</p>
            <p className="text-xs text-slate-500 mt-1">Paperless E-Governance</p>
          </div>
        </div>
      </div>
    </div>
  );
}
