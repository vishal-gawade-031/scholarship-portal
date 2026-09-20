import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Phone, Mail, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#07182c] text-slate-300 border-t-4 border-[#d97706]">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand & Mandate */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-10 h-10 rounded-lg bg-[#0b2545] p-2 flex items-center justify-center text-amber-400 border border-amber-500/30">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="font-heading font-bold text-base text-white leading-tight">
                  National Tribal Scholarship
                </p>
                <p className="text-[11px] text-amber-400 uppercase tracking-wider font-semibold">
                  Ministry of Tribal Affairs, GoI
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dedicated unified e-Governance platform providing equitable educational opportunities, seamless application submission, multi-tiered institutional scrutiny, and DBT fund disbursement for Scheduled Tribe (ST) students across India.
            </p>
            <div className="pt-2 flex items-center space-x-2 text-xs text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Benefit Transfer (DBT) via PFMS</span>
            </div>
          </div>

          {/* Quick Portal Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm tracking-wide uppercase mb-4 border-l-2 border-amber-400 pl-2">
              Explore Portal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  All Tribal Scholarship Schemes
                </Link>
              </li>
              <li>
                <Link to="/eligibility" className="hover:text-amber-400 transition-colors">
                  Interactive Eligibility Checker
                </Link>
              </li>
              <li>
                <Link to="/application-process" className="hover:text-amber-400 transition-colors">
                  8-Stage Application Guide
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">
                  Constitutional Provisions & Mandate
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-amber-400 transition-colors">
                  Institute & Officer Verification Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Scholarship Schemes */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm tracking-wide uppercase mb-4 border-l-2 border-amber-400 pl-2">
              Featured Schemes
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  Pre-Matric Scholarship (Class 9 & 10)
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  Post-Matric Scholarship (11th, 12th, UG, PG)
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  Top Class Education Scholarship (IITs/NITs)
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  National Fellowship for ST Students (NFST)
                </Link>
              </li>
              <li>
                <Link to="/scholarships" className="hover:text-amber-400 transition-colors">
                  National Overseas Scholarship for ST (NOS)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Helpdesk */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm tracking-wide uppercase mb-4 border-l-2 border-amber-400 pl-2">
              Toll-Free Helpdesk
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-white font-semibold">1800-11-7777 / 011-23388482</p>
                  <p className="text-[11px] text-slate-400">Monday - Friday (9:30 AM - 6:00 PM)</p>
                </div>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-slate-300">support.scholarship-st@gov.in</span>
              </div>
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span>
                  Ministry of Tribal Affairs, Shastri Bhawan, Dr. Rajendra Prasad Road, New Delhi – 110001
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#040f1c] py-4 px-4 sm:px-6 lg:px-8 text-xs border-t border-slate-800 text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
          <p>© 2026 Integrated Scholarship Management System for Tribal Students. Designed for MCA Final Project Defense.</p>
          <div className="flex space-x-4">
            <span className="text-slate-400">Compliant with GIGW (Guidelines for Indian Govt Websites)</span>
            <span>•</span>
            <span className="text-emerald-400 font-mono">Status: All Services Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
