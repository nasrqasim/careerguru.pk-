"use client";

import { FileText, Download, Sparkles, CheckCircle2, ArrowRight, Zap, Target, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CVBuilderPage() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      
      {/* 📄 CV BUILDER HERO (Indigo Theme) */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-white border-b border-slate-100">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container max-w-5xl mx-auto relative z-10 text-center px-6">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-black uppercase tracking-[0.4em] mb-12 shadow-sm">
              <Sparkles size={16} className="fill-indigo-600 animate-pulse" /> AI-Powered Resume Architect
            </div>
            
            <h1 className="text-6xl md:text-[8rem] font-black mb-10 tracking-tighter leading-[0.8] text-slate-900 italic font-black">Build a CV that <br/> <span className="text-indigo-600 tracking-tighter font-black">Wins the Game.</span></h1>
            <p className="text-slate-500 text-2xl md:text-3xl font-bold mb-16 max-w-3xl mx-auto leading-relaxed italic">
               Our intelligent engine helps you bypass ATS filters and land more interviews with premium, data-backed templates.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
               <button className="bg-slate-900 text-white py-6 px-16 text-xl font-black rounded-2xl shadow-xl hover:bg-indigo-600 transition-all active:scale-95 flex items-center gap-3">
                  <FileText className="text-indigo-400" /> Start Building Now
               </button>
               <button className="bg-white border border-slate-200 text-slate-600 py-6 px-16 text-xl font-black rounded-2xl hover:border-indigo-200 hover:text-indigo-600 transition-all active:scale-95">
                  View Templates
               </button>
            </div>
         </div>
      </section>

      {/* 🛠️ FEATURES SECTION (Bento Grid) */}
      <section className="py-32 bg-[#f8fafc]">
        <div className="container max-w-7xl mx-auto px-6">
           <div className="text-center mb-24">
              <span className="text-indigo-600 font-black text-xs uppercase tracking-[0.4em] mb-4 block">Engine Features</span>
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tighter italic">Engineered for <span className="text-indigo-600">Success.</span></h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl hover:shadow-4xl transition-all group">
                 <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-10 group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:rotate-6">
                    <Target size={28} />
                 </div>
                 <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tighter">ATS-Optimized</h3>
                 <p className="text-slate-500 font-medium leading-relaxed">Specifically designed to scan through Applicant Tracking Systems used by top multinationals.</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-slate-950 p-12 rounded-[3.5rem] shadow-4xl text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full"></div>
                 <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-10 group-hover:scale-110 transition-transform">
                    <Zap size={28} className="fill-indigo-400" />
                 </div>
                 <h3 className="text-2xl font-black mb-4 tracking-tighter italic">AI Skill Mapping</h3>
                 <p className="text-slate-400 font-medium leading-relaxed">Our AI suggests high-impact keywords and skills based on the target job you're aiming for.</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl hover:shadow-4xl transition-all group">
                 <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-10 group-hover:bg-emerald-600 group-hover:text-white transition-all transform group-hover:-rotate-6">
                    <ShieldCheck size={28} />
                 </div>
                 <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tighter">One-Click Export</h3>
                 <p className="text-slate-500 font-medium leading-relaxed">Download your resume in high-fidelity PDF, Word, or TXT formats, ready for immediate submission.</p>
              </div>
           </div>
        </div>
      </section>

      {/* 🚀 QUICK CTA */}
      <section className="py-32 bg-white text-center">
         <div className="container max-w-4xl px-6 relative z-10 mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-10 text-slate-900 tracking-tighter leading-tight italic">Your Future <br/> Starts Here.</h2>
            <p className="text-slate-500 text-xl md:text-2xl mb-16 font-medium leading-relaxed italic opacity-80">
               "Join 10,000+ applicants who have secured roles using our resume builder."
            </p>
            <Link href="/auth/register" className="bg-indigo-600 text-white py-6 px-16 text-xl font-black rounded-2xl shadow-xl hover:bg-slate-950 transition-all active:scale-95 inline-flex items-center gap-4">
               Build My Resume Now <ArrowRight size={24} />
            </Link>
         </div>
      </section>

    </div>
  );
}
