"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Plus, 
  FileText, 
  Search, 
  MoreVertical, 
  Download, 
  Edit3, 
  Trash2, 
  Layout, 
  Clock, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function ResumesDashboard() {
  const [resumes, setResumes] = useState([
    { id: 1, name: "Product Design CV - 2024", lastEdited: "2 hours ago", template: "Europass Pro" },
    { id: 2, name: "Senior Dev Resume", lastEdited: "5 days ago", template: "Modern Tech" },
  ]);

  return (
    <div className="bg-[#0F172A] min-h-screen pb-32">
      
      {/* 🏙️ PREMIUM HERO SECTION */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[#1E1B4B] border-b border-white/5">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=2850&q=80')] opacity-5 bg-center bg-cover grayscale"></div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6366F1]/10 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container max-w-7xl mx-auto relative z-10 px-6">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-12">
               <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#A78BFA] text-xs font-bold uppercase tracking-[0.4em] mb-12 shadow-sm">
                    <Layout size={16} /> ATS-Optimized Documentation
                  </div>
                  <h1 className="text-6xl md:text-[8rem] font-bold mb-10 tracking-tighter leading-[0.8] text-[#E5E7EB]">Your <span className="text-[#A78BFA] italic">Career Assets.</span></h1>
                  <p className="text-[#E5E7EB]/70 text-2xl md:text-3xl font-normal leading-relaxed">Manage and deploy professional resumes tailored for high-performance roles.</p>
               </div>
               
               <Link href="/resumes/create" className="bg-[#6366F1] hover:bg-[#4F46E5] text-white py-8 px-12 rounded-[2.5rem] font-bold text-2xl flex items-center justify-center gap-4 transition-all shadow-4xl active:scale-95 group mb-4 no-underline">
                  New Trajectory <Plus size={32} className="group-hover:rotate-90 transition-transform duration-500" />
               </Link>
            </div>
         </div>
      </section>

      {/* 📋 RESUME GRID */}
      <section className="container max-w-7xl mx-auto pt-24 px-6">
         <div className="flex items-center justify-between mb-16 px-4">
            <h2 className="text-3xl font-bold text-[#A78BFA] flex items-center gap-4">
               <FileText size={32} /> Active Portfolios
            </h2>
            <div className="relative">
               <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-[#A78BFA]" size={20} />
               <input type="text" placeholder="Search templates..." className="bg-[#1E1B4B] border border-white/5 rounded-2xl py-4 pl-16 pr-8 text-[#E5E7EB] placeholder-white/20 outline-none focus:border-[#6366F1] transition-all" />
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* New Call to Action */}
            <Link href="/resumes/create" className="group relative bg-[#131127] border-2 border-dashed border-[#6366F1]/30 p-12 rounded-[3.5rem] flex flex-col items-center justify-center text-center hover:border-[#6366F1] transition-all h-[450px] overflow-hidden no-underline">
               <div className="w-24 h-24 bg-[#6366F1]/10 rounded-3xl flex items-center justify-center text-[#A78BFA] mb-8 group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-700">
                  <Plus size={48} />
               </div>
               <h3 className="text-2xl font-bold text-[#E5E7EB] mb-4">Initialize New CV</h3>
               <p className="text-[#E5E7EB]/40 max-w-[200px]">Launch the Europass-inspired AI builder engine.</p>
               <div className="absolute inset-0 bg-gradient-to-t from-[#6366F1]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>

            {resumes.map(resume => (
              <div key={resume.id} className="group relative bg-[#1E1B4B] border border-white/5 p-12 rounded-[3.5rem] hover:border-[#6366F1]/50 hover:shadow-4xl transition-all duration-700 h-[450px] flex flex-col overflow-hidden">
                 {/* Visual Mockup Area */}
                 <div className="flex-grow bg-[#0F172A] rounded-3xl mb-8 p-6 flex flex-col gap-3 group-hover:scale-[0.98] transition-all origin-top">
                    <div className="w-1/2 h-4 bg-white/10 rounded-full"></div>
                    <div className="w-full h-2 bg-white/5 rounded-full"></div>
                    <div className="w-full h-2 bg-white/5 rounded-full"></div>
                    <div className="w-full h-2 bg-white/5 rounded-full"></div>
                    <div className="w-full h-2 bg-white/5 rounded-full"></div>
                    <div className="w-3/4 h-2 bg-white/5 rounded-full"></div>
                    <div className="mt-4 flex gap-2">
                       <div className="w-8 h-8 rounded-lg bg-[#6366F1]/20"></div>
                       <div className="w-8 h-8 rounded-lg bg-[#6366F1]/20"></div>
                    </div>
                 </div>

                 <div className="mt-auto">
                    <h3 className="text-2xl font-bold text-[#E5E7EB] mb-2 group-hover:text-[#A78BFA] transition-colors line-clamp-1">{resume.name}</h3>
                    <div className="flex items-center gap-4 text-[#E5E7EB]/40 text-xs font-bold uppercase tracking-widest mb-8">
                       <Clock size={16} /> Edited {resume.lastEdited}
                    </div>

                    <div className="flex items-center gap-4">
                       <Link href="/resumes/create" className="flex-1 bg-white/5 hover:bg-[#6366F1] text-white py-4 rounded-2xl flex items-center justify-center gap-2 transition-all font-bold no-underline">
                          <Edit3 size={18} /> Edit
                       </Link>
                       <button className="w-14 h-14 bg-white/5 hover:bg-emerald-600 text-white rounded-2xl flex items-center justify-center transition-all group/btn">
                          <Download size={20} className="group-hover/btn:scale-110 transition-transform" />
                       </button>
                    </div>
                 </div>
              </div>
            ))}
         </div>
      </section>

      {/* 🎨 THEME OPTIMIZER */}
      <section className="container max-w-7xl mx-auto mt-40 px-6">
         <div className="bg-gradient-to-r from-[#1E1B4B] to-[#131127] rounded-[4rem] p-16 md:p-24 border border-white/5 flex flex-col lg:flex-row items-center gap-20 overflow-hidden relative group">
            <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-[#6366F1]/20 transition-all duration-1000"></div>
            
            <div className="flex-1 relative z-10 text-center lg:text-left">
               <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[0.65rem] font-bold uppercase tracking-[0.4em] mb-10">
                  <Sparkles size={14} /> Neural Template Engine
               </div>
               <h2 className="text-5xl md:text-6xl font-black text-[#E5E7EB] tracking-tighter mb-8 leading-tight">Master the <span className="text-[#A78BFA] italic">First Impression.</span></h2>
               <p className="text-[#E5E7EB]/60 text-xl font-normal mb-12 leading-relaxed">Our Europass-inspired layouts are engineered to pass through Applicant Tracking Systems (ATS) while striking a visually dominant chord with human recruiters.</p>
               <button className="bg-white/5 hover:bg-white/10 text-white py-5 px-10 rounded-2xl font-bold text-lg flex items-center gap-3 transition-all border border-white/10 hover:border-white/20">
                  Explore Templates <ArrowRight size={20} />
               </button>
            </div>

            <div className="w-full lg:w-[400px] grid grid-cols-2 gap-6 relative z-10 opacity-60 group-hover:opacity-100 transition-opacity duration-700">
               {[1, 2, 3, 4].map(i => (
                  <div key={i} className="aspect-[3/4] bg-[#0F172A] rounded-2xl border border-white/5 p-4 flex flex-col gap-2 shadow-2xl">
                     <div className="w-1/2 h-2 bg-white/10 rounded-full"></div>
                     <div className="w-full h-1 bg-white/5 rounded-full"></div>
                     <div className="w-full h-1 bg-white/5 rounded-full"></div>
                     <div className="w-3/4 h-1 bg-white/5 rounded-full"></div>
                  </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
