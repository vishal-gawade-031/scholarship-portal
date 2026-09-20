import React from 'react';
import { Link } from 'react-router-dom';
import {
  UserPlus,
  Search,
  FileEdit,
  Upload,
  Building,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function ApplicationProcess() {
  const steps = [
    {
      num: '01',
      title: 'Portal Registration & Aadhaar Linkage',
      icon: UserPlus,
      desc: 'Student creates an account on the National Tribal Scholarship Portal using their active mobile number and Aadhaar details. An SMS OTP verifies identity.',
      tips: 'Ensure your Aadhaar name matches your high school marksheets exactly.',
    },
    {
      num: '02',
      title: 'Profile Setup & Community Verification',
      icon: Search,
      desc: 'Fill in your permanent demographic details, sub-tribe designation (Gond, Bhil, Santhal, Baiga, etc.), and digital ST Caste Certificate number.',
      tips: 'Caste certificates are verified against the state revenue digital repository.',
    },
    {
      num: '03',
      title: 'Select Scheme & Fill 8-Step Application',
      icon: FileEdit,
      desc: 'Select from Pre-Matric, Post-Matric, Top Class, NFST, or NOS. Complete the multi-tab form covering Personal, Academic, Family, and Bank Account details.',
      tips: 'You can Save as Draft at any step and resume later without losing data.',
    },
    {
      num: '04',
      title: 'Digital Certificate Upload',
      icon: Upload,
      desc: 'Upload clear scanned PDFs or images of Income Certificate, Caste Certificate, previous year marksheets, fee receipt, and Bonafide certificate from college.',
      tips: 'File sizes must be under 5 MB. PDF or JPEG formats recommended.',
    },
    {
      num: '05',
      title: 'Stage 1: Institutional Scrutiny',
      icon: Building,
      desc: 'The College/Institute Nodal Officer logs in, validates current enrollment, course fee structure, and regular attendance, and forwards the application with remarks.',
      tips: 'If discrepancies arise, the officer requests correction directly via the portal.',
    },
    {
      num: '06',
      title: 'Stage 2: District Welfare Verification',
      icon: ShieldCheck,
      desc: 'The District Welfare Officer (DWO) verifies the caste certificate authenticity, annual family income limits, and gives official sanction approval.',
      tips: 'Approved applications enter the DBT disbursement clearinghouse.',
    },
    {
      num: '07',
      title: 'PFMS Direct Benefit Transfer (DBT)',
      icon: CreditCard,
      desc: 'The sanctioned grant is routed through the Public Financial Management System (PFMS) and credited directly to the student\'s Aadhaar-seeded bank account.',
      tips: 'Students receive an SMS notification with the PFMS UTR tracking number.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
          Official Applicant Guide
        </span>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
          End-to-End Application & Verification Flow
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          A step-by-step walkthrough of how tribal students apply and track scholarship grants from initial submission to bank disbursement.
        </p>
      </div>

      {/* Steps Timeline */}
      <div className="space-y-6">
        {steps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.num}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm hover:shadow-gov transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div className="flex items-start space-x-5">
                <div className="w-14 h-14 rounded-2xl bg-[#0b2545] text-amber-400 font-extrabold font-heading text-lg flex items-center justify-center shrink-0 shadow-md">
                  {item.num}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-heading font-bold text-base text-[#0b2545]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                    {item.desc}
                  </p>
                  <div className="inline-flex items-center space-x-1 text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium border border-emerald-200 mt-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span><strong>Helpful Tip:</strong> {item.tips}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Action Card */}
      <div className="bg-[#0b2545] text-white rounded-3xl p-8 text-center space-y-4 shadow-lg">
        <h3 className="text-xl sm:text-2xl font-heading font-bold">
          Ready to Begin Your Scholarship Application?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
          Ensure you have your Aadhaar number, digital ST Caste Certificate, and bank account details on hand.
        </p>
        <div className="pt-2 flex justify-center space-x-4">
          <Link
            to="/register"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3 rounded-xl transition-all shadow-md text-xs"
          >
            Create Student Account
          </Link>
          <Link
            to="/scholarships"
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all text-xs border border-white/20"
          >
            Browse Available Schemes
          </Link>
        </div>
      </div>
    </div>
  );
}
