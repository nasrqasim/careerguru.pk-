"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Users, Plus, Star, Link as LinkIcon, Mail, User, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export default function NewMentor() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    field: "Software Engineering",
    experience: "5+ Years",
    contact: "",
    bio: "",
    imageUrl: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/mentors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) router.push("/dashboard/mentors");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-5xl">
      <div className="mb-16">
        <Link href="/dashboard/mentors" className="text-[#E5E7EB]/50 hover:text-indigo-600 font-black flex items-center gap-3 mb-10 transition-all group uppercase text-xs tracking-[0.3em] text-decoration-none">
          <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> Back to Roster
        </Link>
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20">
              <Users size={36} />
           </div>
           <div>
              <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-2 block">Personnel Acquisition</span>
              <h1 className="text-5xl md:text-6xl font-black text-[#E5E7EB] tracking-tighter leading-none italic">
                Enroll <span className="text-indigo-600">New Master</span>.
              </h1>
           </div>
        </div>
      </div>

      <div className="bg-[#1E1B4B] border border-transparent rounded-[3.5rem] p-12 md:p-24 shadow-4xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50 rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <User size={16} /> Full Professional Identity
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Dr. Hammad Khan"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-2xl font-black text-[#E5E7EB] placeholder-slate-300 focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <ShieldCheck size={16} /> Mastery Domain
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Artificial Intelligence"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.field}
              onChange={(e) => setFormData({ ...formData, field: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Star size={16} /> Track Record (Experience)
            </label>
            <input
              required
              type="text"
              placeholder="e.g. 10+ Years"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.experience}
              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Mail size={16} /> Communication Endpoint
            </label>
            <input
              required
              type="text"
              placeholder="e.g. linkedin.com/in/username"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-lg font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Expert Bio / Mission Vision</label>
            <textarea
              required
              rows={4}
              placeholder="Briefly describe the expert's background and strategic achievements..."
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none resize-none italic leading-relaxed"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <LinkIcon size={16} /> Profile Node (Image URL)
            </label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-lg font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 pt-12">
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-[#0F172A] text-white font-black py-8 rounded-[2.5rem] text-2xl shadow-4xl hover:bg-indigo-600 hover:-translate-y-2 active:scale-95 transition-all flex items-center justify-center gap-5 group"
            >
              {loading ? "Vetting..." : <>Sync Expert Node <Save size={32} className="group-hover:rotate-12 transition-transform duration-500" /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
