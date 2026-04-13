"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Sparkles, MonitorPlay, Link as LinkIcon, Layers, CreditCard, Tag } from "lucide-react";
import Link from "next/link";

export default function NewCourse() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    platform: "",
    price: "Free",
    level: "Beginner",
    link: "",
    category: "Technology",
    imageUrl: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) router.push("/dashboard/courses");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-5xl">
      <div className="mb-16">
        <Link href="/dashboard/courses" className="text-[#E5E7EB]/50 hover:text-indigo-600 font-black flex items-center gap-3 mb-10 transition-all group uppercase text-xs tracking-[0.3em] text-decoration-none">
          <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> Back to Catalog
        </Link>
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-600/20">
              <Sparkles size={36} />
           </div>
           <div>
              <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-2 block">Repository Initialization</span>
              <h1 className="text-5xl md:text-6xl font-black text-[#E5E7EB] tracking-tighter leading-none italic">
                Initialize <span className="text-indigo-600">New Catalyst</span>.
              </h1>
           </div>
        </div>
      </div>

      <div className="bg-[#1E1B4B] border border-transparent rounded-[3.5rem] p-12 md:p-24 shadow-4xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-50 rounded-full blur-[120px] opacity-40 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <MonitorPlay size={16} /> Course Designation
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Advanced AI Strategy & Implementation"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-2xl font-black text-[#E5E7EB] placeholder-slate-300 focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Tag size={16} /> Origin Platform
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Coursera Elite, edX, Meta"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.platform}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Layers size={16} /> Mastery Tier
            </label>
            <div className="relative">
               <select
                 className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none appearance-none tracking-tighter"
                 value={formData.level}
                 onChange={(e) => setFormData({ ...formData, level: e.target.value })}
               >
                 <option>Beginner</option>
                 <option>Intermediate</option>
                 <option>Advanced</option>
                 <option>Professional Tier</option>
               </select>
               <Layers className="absolute right-8 top-1/2 -translate-y-1/2 text-[#E5E7EB]/30 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
               <CreditCard size={16} /> Yield Logic (Price)
            </label>
            <input
              required
              type="text"
              placeholder="e.g. Free Tier, $49, Subscription"
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <Tag size={16} /> Strategic Domain
            </label>
            <div className="relative">
               <select
                 className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none appearance-none tracking-tighter"
                 value={formData.category}
                 onChange={(e) => setFormData({ ...formData, category: e.target.value })}
               >
                 <option>Technology</option>
                 <option>Data Science</option>
                 <option>Digital Marketing</option>
                 <option>Product Design</option>
                 <option>Strategic Business</option>
               </select>
               <Sparkles className="absolute right-8 top-1/2 -translate-y-1/2 text-[#E5E7EB]/30 pointer-events-none" size={20} />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4 flex items-center gap-2">
              <LinkIcon size={16} /> Deployment URL (Access Link)
            </label>
            <input
              required
              type="url"
              placeholder="https://..."
              className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 rounded-3xl py-8 px-10 text-lg font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] transition-all outline-none tracking-tighter"
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            />
          </div>

          <div className="md:col-span-2 pt-12">
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-[#0F172A] text-white font-black py-8 rounded-[2.5rem] text-2xl shadow-4xl hover:bg-indigo-600 hover:-translate-y-2 active:scale-95 transition-all flex items-center justify-center gap-5 group"
            >
              {loading ? "Initializing Catalyst..." : <>Capture Catalyst Module <Save size={32} className="group-hover:rotate-12 transition-transform duration-500" /></>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
