import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchScholarships } from '../../store/slices/scholarshipSlice';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Users,
  FileCheck,
  CreditCard,
  ShieldCheck,
  Building2,
  Calendar,
  Sparkles,
  HelpCircle,
  FileText,
  Clock,
  Award,
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';

export default function Home() {
  const dispatch = useDispatch();
  const { items: scholarships, isLoading } = useSelector((state) => state.scholarships);

  useEffect(() => {
    dispatch(fetchScholarships());
  }, [dispatch]);

  const stats = [
    { label: 'Total Scholarships Available', value: `${scholarships.length || 9} ST Schemes`, icon: GraduationCap, sub: 'Centrally Sponsored ST Schemes' },
    { label: 'Registered ST Students', value: '1,42,850+', icon: Users, sub: 'Across 28 States & UTs' },
    { label: 'Applications Processed', value: '89,410', icon: FileCheck, sub: 'Current Academic Cycle 2026-27' },
    { label: 'Scholarships Disbursed', value: '₹32.5+ Crore', icon: CreditCard, sub: 'Direct Benefit Transfer (DBT)' },
  ];

  const workflowSteps = [
    { step: 1, title: 'One-Time Registration', desc: 'Create ST student account using Aadhaar and mobile number.' },
    { step: 2, title: 'Check Eligibility', desc: 'Instantly check criteria for Pre-Matric, Post-Matric, NFST, Top Class & NOS.' },
    { step: 3, title: 'Fill Application Form', desc: 'Complete the structured 8-step application form with academic & bank details.' },
    { step: 4, title: 'Upload ST Certificates', desc: 'Upload digital copies of Caste, Income, Marksheet & Bonafide certificates.' },
    { step: 5, title: 'Institute Verification', desc: 'College Nodal Officer scrutinizes credentials and bonafide enrollment.' },
    { step: 6, title: 'District Endorsement', desc: 'District Welfare Officer validates caste authenticity and sanctions grant.' },
    { step: 7, title: 'DBT Fund Disbursement', desc: 'Direct credit into your Aadhaar-seeded bank account via PFMS.' },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#07182c] via-[#0b2545] to-[#133b5c] text-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>National Tribal Scholarship Portal • Ministry of Tribal Affairs</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight leading-tight">
              Empowering <span className="text-amber-400">Tribal Students</span> Through Accessible Scholarships
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              A unified, transparent e-Governance platform for Scheduled Tribe (ST) students to discover, apply for, verify, and track scholarships from secondary school to overseas doctoral research.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/scholarships"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-amber-500/20 flex items-center space-x-2 text-sm"
              >
                <span>Find Scholarships</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/eligibility"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-xl transition-all text-sm flex items-center space-x-2 backdrop-blur-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Check Eligibility</span>
              </Link>
              <Link
                to="/login"
                className="bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold px-6 py-3.5 rounded-xl transition-all text-sm flex items-center space-x-2"
              >
                <span>Officer Desk</span>
              </Link>
            </div>

            {/* Quick Assurance Tags */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-700/60 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>100% Aadhaar Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>PFMS DBT Direct Credit</span>
              </div>
              <div className="flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>AISHE Verified Colleges</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Right Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl text-slate-100 space-y-5">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-white">Central ST Scholarship Desk</h3>
                    <p className="text-[11px] text-slate-300">Live Application Window: 2026-2027</p>
                  </div>
                </div>
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                  PORTAL OPEN
                </span>
              </div>

              {/* Sample Notification Preview Card */}
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-700/60 flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="font-semibold text-white">Top Class Education for ST Students</p>
                    <p className="text-slate-300 text-[11px]">Full tuition + ₹2,20,000 allowance for IITs, NITs, IIMs, AIIMS</p>
                    <p className="text-amber-400 font-mono text-[10px] mt-1">Deadline: 15 Nov 2026</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-700/60 flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="font-semibold text-white">National Fellowship (NFST)</p>
                    <p className="text-slate-300 text-[11px]">Up to ₹42,000/month research grant for ST Ph.D. scholars</p>
                    <p className="text-amber-400 font-mono text-[10px] mt-1">Deadline: 31 Oct 2026</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-700/60 flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 shrink-0"></div>
                  <div>
                    <p className="font-semibold text-white">National Overseas Scholarship (NOS)</p>
                    <p className="text-slate-300 text-[11px]">Full tuition + US $15,400 stipend for Masters/Ph.D. abroad</p>
                    <p className="text-amber-400 font-mono text-[10px] mt-1">Deadline: 15 Oct 2026</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/register"
                  className="w-full block text-center bg-white text-[#0b2545] font-bold py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-xs shadow-md"
                >
                  Start New ST Student Registration
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-gov border border-slate-200/80 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#0b2545] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#0b2545]" />
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545] tracking-tight">
                    {item.value}
                  </p>
                  <p className="text-xs font-semibold text-slate-700 mt-1">{item.label}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Scholarship Schemes Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">
              <Award className="w-4 h-4" />
              <span>Direct Ministry Schemes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
              Tribal Scholarship Schemes
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Choose the designated scholarship tailored to your educational level and eligibility.
            </p>
          </div>
          <Link
            to="/scholarships"
            className="text-sm font-semibold text-[#0b2545] hover:text-amber-700 flex items-center space-x-1"
          >
            <span>View All Schemes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Scheme Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-12 text-center text-slate-500">
              Loading scholarship schemes...
            </div>
          ) : (
            scholarships.slice(0, 6).map((scheme) => (
              <div
                key={scheme._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-gov-lg transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="bg-slate-100 text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {scheme.category}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-700 font-semibold flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Due: {new Date(scheme.applicationDeadline).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#0b2545] group-hover:text-amber-600 transition-colors leading-snug">
                      {scheme.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                      {scheme.description}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Financial Grant:</span>
                      <span className="font-bold text-emerald-700 font-mono text-sm">
                        ₹{scheme.financialBenefits?.annualGrant?.toLocaleString('en-IN')} / year
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Income Ceiling:</span>
                      <span className="font-semibold text-slate-700">
                        ₹{(scheme.eligibilityCriteria?.maxIncomeLimit / 100000).toFixed(1)} Lakh/yr
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <Link
                    to={`/scholarships/${scheme._id}`}
                    className="text-xs font-bold text-[#0b2545] hover:text-amber-600 flex items-center space-x-1"
                  >
                    <span>View Scheme Guidelines</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    to="/eligibility"
                    className="bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Check Eligibility
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 7-Stage Application Process */}
      <section className="bg-white border-y border-slate-200 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Application Lifecycle
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#0b2545]">
              How the Scholarship Portal Works
            </h2>
            <p className="text-sm text-slate-600">
              From student enrollment to final Direct Benefit Transfer (DBT) disbursement, every stage is completely digitized and tracked in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {workflowSteps.map((step) => (
              <div
                key={step.step}
                className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col justify-between text-center relative group hover:bg-amber-50/50 hover:border-amber-300 transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-[#0b2545] text-amber-400 font-bold flex items-center justify-center mx-auto text-sm shadow-sm group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>
                  <h4 className="font-heading font-bold text-xs text-slate-900 mt-3 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/application-process"
              className="inline-flex items-center space-x-2 bg-[#0b2545] hover:bg-[#133b5c] text-white text-xs font-semibold px-6 py-3 rounded-xl transition-all shadow-sm"
            >
              <span>Read Full Step-by-Step Documentation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Student & Institutional Queries</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#0b2545]">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-slate-500">
            Clear guidelines for tribal candidates and college verification officers.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-heading font-bold text-sm text-[#0b2545]">
              Q. Who is eligible to apply through this portal?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Any student belonging to the Scheduled Tribe (ST) category holding a valid digital Caste Certificate issued by an authorized state authority (Sub-Divisional Magistrate / Tehsildar) and meeting the scheme-specific academic and family income criteria can register and apply.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-heading font-bold text-sm text-[#0b2545]">
              Q. How are scholarship grants disbursed to students?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Scholarships are disbursed directly into the student's personal bank account through the Public Financial Management System (PFMS) under Direct Benefit Transfer (DBT). The bank account must be seeded with the student's Aadhaar number.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <h4 className="font-heading font-bold text-sm text-[#0b2545]">
              Q. What happens if an application requires correction?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              If an Institute or District Verification Officer notes any deficiency (such as unclear documents or incorrect enrollment numbers), they will mark the application as "Correction Required" with explicit remarks. The student receives an instant notification and can edit the deficient section and re-submit.
            </p>
          </div>
        </div>

        <div className="text-center pt-2">
          <Link
            to="/faqs"
            className="text-xs font-bold text-[#0b2545] hover:text-amber-700 underline underline-offset-4"
          >
            Browse all 18+ Frequently Asked Questions →
          </Link>
        </div>
      </section>
    </div>
  );
}
