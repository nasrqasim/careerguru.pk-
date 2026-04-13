"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Briefcase, Plus, MapPin, Building2, Globe, Link as LinkIcon, Sparkles } from "lucide-react";
import Link from "next/link";

export default function NewJob() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "Islamabad, PK",
    type: "Full-time",
    salary: "Competitive",
    category: "Technology",
    applyLink: "",
    description: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) router.push("/dashboard/jobs");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-5xl">
      <div className="mb-16">
        <Link href="/dashboard/jobs" className="text-[#E5E7EB]/50 hover:text-indigo-600 font-black flex items-center gap-3 mb-10 transition-all group uppercase text-xs tracking-[0.3em] text-decoration-none">
          <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> Back to Workspace
        </Link>
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20">
              <Briefcase size={36} />
           </div>
           <div>
              <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-2 block">Tactical Deployment</span>
              <h1 className="text-5xl md:text-6xl font-black text-[#E5E7EB] tracking-tighter leading-none italic">
                Dispatch <span className="text-indigo-600">New Role</span>.
              </h1>
           </div>
        </div>
      </div>

      <div className="bg-[#1E1B4B] border border-transparent rounded-[3.5rem] p-12 md:p-24 shadow-4xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50 rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Sparkles size={14} className="text-indigo-600 fill-indigo-600" /> Operational Designation
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Senior Cloud Infrastructure Architect"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-2xl font-black text-[#E5E7EB] placeholder-slate-300 focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Building2 size={16} /> Origin Ecosystem
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Systems Limited"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <MapPin size={16} /> Coordinate (Location)
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Lahore, PK (Hybrid)"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Globe size={16} /> Modality Type
            </label>
            <div className="relative">
               <select
                 className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none appearance-none tracking-tighter"
                 value={formData.type}
                 onChange={(e) => setFormData({ ...formData, type: e.target.value })}
               >
                 <option>Full-time</option>
                 <option>Part-time</option>
                 <option>Contract</option>
                 <option>Internship</option>
                 <option>Freelance</option>
               </select>
               <Plus size={20} className="absolute right-8 top-1/2 -translate-y-1/2 rotate-45 text-[#E5E7EB]/30 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <TrendingUp size={16} /> Salary Yield
            </label>
            <input
              required
              type="text"
              placeholder="e.g. 150k - 250k PKR"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <LinkIcon size={16} /> Deployment Endpoint (Apply Link)
            </label>
            <input
              required
              type="url"
              placeholder="https://company.com/careers/apply"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-lg font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.applyLink}
              onChange={(e) => setFormData({ ...formData, applyLink: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 pt-12">
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-[#0F172A] text-white font-black py-8 rounded-[2.5rem] text-2xl shadow-4xl hover:bg-indigo-600 hover:-translate-y-2 active:scale-95 transition-all flex items-center justify-center gap-5 group"
            >
              {loading ? "Initializing..." : <>Initialize Role <Save size={32} className="group-hover:rotate-12 transition-transform duration-500" /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
