import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Phone, Mail, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#07182c] text-slate-300 border-t-4 border-[#d97706]">
      {/* Main Footer Content */}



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
