"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search, User, Mail, MessageSquare, Star, ShieldCheck, MoreVertical } from "lucide-react";
import Link from "next/link";

export default function ManageMentors() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/mentors")
      .then(res => res.json())
      .then(data => {
        setMentors(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Remove this expert from the platform? This action is permanent.")) return;
    try {
        await fetch(`/api/mentors?id=${id}`, { method: "DELETE" });
        setMentors(mentors.filter(m => m.id !== id));
    } catch (error) {
        console.error("Delete failed:", error);
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-10 mb-20 px-4">
         <div>
            <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-4 block text-center md:text-left">Expert Infrastructure Layer</span>
            <h1 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-none mb-6 italic">Professional <span className="text-indigo-600">Roster</span>.</h1>
            <p className="text-[#E5E7EB]/70 text-xl font-medium italic opacity-80">Monitoring <strong className="text-slate-950 font-black">{mentors.length} Verified</strong> industry masters on the local grid.</p>
         </div>
         <Link href="/dashboard/mentors/new" className="bg-[#0F172A] hover:bg-indigo-600 text-white py-6 px-12 rounded-[2rem] shadow-2xl flex items-center justify-center gap-4 font-black text-xl transition-all active:scale-95 group text-decoration-none">
            <Plus size={28} className="group-hover:rotate-90 transition-transform duration-700" /> Enroll Master
         </Link>
      </div>

      {/* FILTER BAR */}
      <div className="bg-[#1E1B4B] border border-transparent p-4 rounded-[3rem] mb-16 flex flex-col md:flex-row justify-between items-center shadow-4xl group">
         <div className="flex items-center gap-6 flex-1 px-10 py-5 w-full">
            <Search size={28} className="text-[#E5E7EB]/30 group-focus-within:text-indigo-600 transition-colors" />
            <input type="text" placeholder="Search expert nodes by name, field or experience..." className="border-none outline-none w-full text-[#E5E7EB] placeholder-slate-400 font-black text-2xl bg-transparent tracking-tighter" />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-32">
        {loading ? (
           <div className="col-span-full py-48 text-center text-[#E5E7EB]/30 font-black tracking-[0.4em] animate-pulse flex flex-col items-center justify-center italic">
              <User size={64} className="mb-6" /> SYNCING ROSTER STREAM...
           </div>
        ) : mentors.length > 0 ? mentors.map((mentor) => (
          <div key={mentor.id} className="group bg-[#1E1B4B] border border-[#6366F1]/10 p-10 rounded-[3rem] hover:border-indigo-400 hover:shadow-4xl transition-all duration-700 hover:-translate-y-2 flex flex-col relative overflow-hidden h-full shadow-sm">
             
             {/* Delete Button */}
             <button 
                onClick={() => handleDelete(mentor.id)} 
                className="absolute top-8 right-8 text-slate-200 hover:text-rose-500 hover:bg-rose-50 p-3 rounded-xl transition-all z-10 opacity-0 group-hover:opacity-100"
             >
                <Trash2 size={24} />
             </button>

             <div className="flex flex-col items-center mb-10 pt-6">
                <div className="w-24 h-24 rounded-[2rem] bg-[#0F172A] flex items-center justify-center border border-transparent shadow-inner text-4xl font-black text-[#E5E7EB] mb-8 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-2xl group-hover:rotate-[10deg] transition-all duration-700">
                   {mentor.name?.[0] || 'M'}
                </div>
                <h3 className="text-3xl font-black text-[#E5E7EB] mb-2 tracking-tighter text-center italic">{mentor.name}</h3>
                <div className="text-[0.6rem] font-black uppercase tracking-[0.3em] text-indigo-600 bg-indigo-50 px-5 py-2 rounded-xl border border-indigo-100 shadow-sm">{mentor.field}</div>
             </div>

             <div className="flex flex-col gap-4 mb-12 flex-grow">
                <div className="flex items-center gap-4 text-xs font-black text-[#E5E7EB]/70 uppercase tracking-widest bg-[#0F172A] p-5 rounded-2xl border border-transparent italic opacity-80">
                   <Star size={20} className="text-indigo-600 shrink-0"/> {mentor.experience} Track Record
                </div>
                <div className="flex items-center gap-4 text-xs font-black text-[#E5E7EB]/70 uppercase tracking-widest bg-[#0F172A] p-5 rounded-2xl border border-transparent truncate italic opacity-80">
                   <Mail size={20} className="text-[#E5E7EB]/50 shrink-0"/> {mentor.contact?.includes("@") ? mentor.contact : "Link Endpoint Initialized"}
                </div>
             </div>

             <div className="mt-auto">
                <button className="w-full py-5 bg-[#0F172A] text-white font-black rounded-2xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 text-xs uppercase tracking-widest group-hover:scale-[1.02]">
                   Update Module
                </button>
             </div>
          </div>
        )) : (
          <div className="col-span-full py-48 text-center bg-[#0F172A]/30 rounded-[4rem]">
            <div className="flex flex-col items-center justify-center opacity-30 italic">
              <User size={100} className="text-slate-200 mb-10" />
              <div className="text-[#E5E7EB]/50 font-black text-4xl tracking-tighter uppercase mb-2">Expert Grid Zero</div>
              <div className="text-[#E5E7EB]/30 font-bold uppercase tracking-widest text-xs">No professional nodes initialized in current sector</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
