"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { 
  ArrowLeft, 
  BookOpen, 
  TrendingUp, 
  Star, 
  CheckCircle2, 
  Briefcase, 
  MapPin, 
  Zap, 
  DollarSign,
  Compass,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

import { fallbackCareers } from "@/lib/data";

export default function CareerDetailPage() {
  const { id } = useParams();
  const career = fallbackCareers.find(c => c.id === id) || fallbackCareers[0];

  return (
    <div className="bg-[#0F172A] min-h-screen pb-32">
      
      {/* 🏙️ PREMIUM HEADER */}
      <section className="relative pt-48 pb-20 bg-[#1E1B4B] border-b border-white/5 overflow-hidden">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6366F1]/5 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container max-w-7xl mx-auto relative z-10 px-6">
            <Link 
              href="/careers"
              className="group inline-flex items-center gap-2 text-[#E5E7EB]/50 hover:text-[#A78BFA] font-bold mb-12 text-xs uppercase tracking-[0.2em] transition-all"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Roadmaps
            </Link>
            
            <div className="flex flex-col lg:flex-row gap-12 items-end justify-between">
               <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 text-[#A78BFA] font-bold text-xs uppercase tracking-[0.3em] bg-[#6366F1]/10 px-4 py-1.5 rounded-full border border-[#6366F1]/20 mb-6">
                     <Sparkles size={14} className="fill-[#A78BFA]" /> {career.category} Trajectory
                  </div>
                  <h1 className="text-5xl md:text-7xl font-bold text-[#E5E7EB] tracking-tighter leading-tight mb-8">{career.title} <span className="text-[#6366F1]">Blueprint.</span></h1>
                  <p className="text-[#E5E7EB]/70 text-xl md:text-2xl font-normal leading-relaxed">{career.description}</p>
               </div>
               <div className="text-center lg:text-right bg-[#131127] p-8 rounded-[2rem] border border-white/5 shadow-xl min-w-[300px]">
                  <div className="text-[#A78BFA] font-bold text-4xl mb-2 flex items-center justify-center lg:justify-end gap-2">
                     <TrendingUp size={32} className="text-[#6366F1]" /> {career.salaryRange}
                  </div>
                  <div className="text-[0.6rem] font-bold text-[#E5E7EB]/40 uppercase tracking-widest">Average Annual Yield Potential</div>
               </div>
            </div>
         </div>
      </section>

      <div className="container max-w-7xl mx-auto pt-20 px-6 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
         
         {/* 📋 ROADMAP CONTENT */}
         <div className="flex flex-col gap-12">
            
            {/* Steps Architecture */}
            <div className="bg-[#1E1B4B] p-10 md:p-16 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366F1]/5 rounded-full blur-3xl opacity-50"></div>
               <h2 className="text-3xl font-bold text-[#E5E7EB] tracking-tighter mb-16 flex items-center gap-4">
                  <div className="w-1.5 h-10 bg-[#6366F1] rounded-full"></div> Vertical Progression
               </h2>
               
               <div className="flex flex-col gap-0 relative">
                  {(career.roadmap || []).map((step, i) => (
                    <div key={i} className="flex gap-10 group relative">
                       <div className="flex flex-col items-center">
                          <div className="w-14 h-14 rounded-2xl bg-[#0F172A] border border-white/10 text-[#E5E7EB] flex items-center justify-center font-bold text-xl z-10 group-hover:bg-[#6366F1] transition-colors shadow-lg">
                             0{i+1}
                          </div>
                          {i !== career.roadmap.length - 1 && <div className="flex-1 w-0.5 bg-white/5 group-hover:bg-[#6366F1]/20 transition-colors my-2" />}
                       </div>
                       <div className="pb-16 pt-3 flex-1 border-b border-white/5 group-last:border-none">
                          <h3 className="text-2xl font-bold text-[#E5E7EB] tracking-tight mb-3 group-hover:text-[#A78BFA] transition-colors">{step}</h3>
                          <p className="text-[#E5E7EB]/60 text-lg font-normal leading-relaxed">Systematic mastery of this node is required to unlock subsequent phases of your career trajectory.</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Skills Map */}
            <div className="bg-[#1E1B4B] p-10 md:p-16 rounded-[3rem] border border-white/5 shadow-xl">
               <h2 className="text-3xl font-bold text-[#E5E7EB] tracking-tighter mb-12">Prerequisite Skill Map</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(career.skills || []).map((skill, i) => (
                    <div key={i} className="flex items-center gap-4 p-5 bg-[#0F172A] rounded-2xl border border-white/5 font-bold text-[#E5E7EB]/80 hover:border-[#6366F1]/40 hover:bg-[#131127] transition-all group">
                       <CheckCircle2 size={20} className="text-[#A78BFA] group-hover:scale-110 transition-transform" /> 
                       {skill}
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* 🏢 SIDEBAR INFO */}
         <aside className="flex flex-col gap-8">
            <div className="bg-[#1E1B4B] p-10 rounded-[3rem] border border-white/5 shadow-xl">
               <h3 className="text-xl font-black mb-10 text-[#E5E7EB] opacity-50 border-b border-white/5 pb-6 uppercase tracking-widest text-xs">Sector Pulse</h3>
               <div className="flex flex-col gap-8">
                  {[
                    { label: "Market Growth", val: "High / Expanding", icon: <TrendingUp size={22}/> },
                    { label: "Annual Demand", val: "1,200+ New Roles", icon: <Briefcase size={22}/> },
                    { label: "AI Resilience", val: "Automation Proof", icon: <Zap size={22}/> },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5 items-center group">
                       <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#E5E7EB]/40 group-hover:bg-[#6366F1] group-hover:text-white transition-all shadow-sm">
                          {item.icon}
                       </div>
                       <div>
                          <div className="text-[0.65rem] font-bold text-[#E5E7EB]/40 tracking-widest uppercase mb-1">{item.label}</div>
                          <div className="font-bold text-[#E5E7EB] text-lg tracking-tight">{item.val}</div>
                       </div>
                    </div>
                  ))}
               </div>
               <Link href="/quiz" className="bg-[#6366F1] hover:bg-[#4F46E5] text-white w-full py-5 px-10 rounded-2xl font-bold text-lg mt-12 flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group no-underline">
                  Verify Fit <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform" />
               </Link>
            </div>

            <div className="bg-gradient-to-br from-[#6366F1] to-[#1E1B4B] p-10 rounded-[3rem] shadow-4xl text-center relative overflow-hidden text-white group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full"></div>
               <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20 backdrop-blur-md group-hover:scale-105 transition-transform duration-500 shadow-xl">
                     <Zap size={40} className="text-white fill-white" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tighter">Signal Alert</h3>
                  <p className="text-[#E5E7EB] leading-relaxed font-bold">Receive instant operational updates whenever a new role in this vertical is detected.</p>
                  <button className="w-full mt-10 py-5 bg-white text-[#6366F1] font-bold rounded-xl shadow-xl hover:bg-white/90 transition-all">Enable Sync</button>
               </div>
            </div>
         </aside>

      </div>
    </div>
  );
}
