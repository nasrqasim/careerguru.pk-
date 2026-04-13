"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Search, Filter, MoreVertical, CheckCircle, Clock, Briefcase } from "lucide-react";
import Link from "next/link";

export default function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then(res => res.json())
      .then(data => {
        setJobs(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Confirm job deletion? This action cannot be undone.")) return;
    try {
        await fetch(`/api/jobs?id=${id}`, { method: "DELETE" });
        setJobs(jobs.filter(j => j.id !== id));
    } catch (error) {
        console.error("Delete failed:", error);
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-10 mb-20 px-4">
         <div>
            <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-4 block">Workforce Operations Layer</span>
            <h1 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-none mb-6 italic">Job <span className="text-indigo-600">Listings</span>.</h1>
            <p className="text-[#E5E7EB]/70 text-xl font-medium italic opacity-80">Monitoring <strong className="text-slate-950 font-black">{jobs.length} total</strong> nodes across the local employment network.</p>
         </div>
         <Link href="/dashboard/jobs/new" className="bg-[#0F172A] hover:bg-indigo-600 text-white py-6 px-12 rounded-[2rem] shadow-2xl flex items-center justify-center gap-4 font-black text-xl transition-all active:scale-95 group text-decoration-none">
            <Plus size={28} className="group-hover:rotate-90 transition-transform duration-700" /> Post Position
         </Link>
      </div>

      {/* FILTER BAR */}
      <div className="bg-[#1E1B4B] border border-transparent p-4 rounded-[3rem] mb-16 flex flex-col md:flex-row justify-between items-center shadow-4xl group">
         <div className="flex items-center gap-6 flex-1 px-10 py-5 w-full">
            <Search size={28} className="text-[#E5E7EB]/30 group-focus-within:text-indigo-600 transition-colors" />
            <input type="text" placeholder="Search by title, company or location..." className="border-none outline-none w-full text-[#E5E7EB] placeholder-slate-400 font-black text-2xl bg-transparent tracking-tighter" />
         </div>
         <div className="flex gap-4 w-full md:w-auto p-2">
            <button className="flex items-center justify-center w-full md:w-auto gap-4 py-6 px-12 rounded-[2rem] bg-[#0F172A] hover:bg-[#6366F1]/10 border border-transparent text-[#E5E7EB]/70 font-black text-xs uppercase tracking-[0.3em] transition-all">
               <Filter size={20}/> Advanced Layer Filtering
            </button>
         </div>
      </div>

      {/* DATA GRID */}
      <div className="bg-[#1E1B4B] border border-transparent rounded-[3.5rem] overflow-hidden shadow-4xl mb-32 border-t-8 border-t-indigo-600">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0F172A]/70 border-b border-transparent">
                <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Position Details</th>
                <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Signal Status</th>
                <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Compensation</th>
                <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em] text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="4" className="p-32 text-center text-[#E5E7EB]/30 font-black tracking-[0.4em] animate-pulse italic"><div className="flex flex-col items-center gap-6"><Briefcase size={64} /> SYNCING DATA STREAM...</div></td></tr>
              ) : jobs.length > 0 ? jobs.map((job) => (
                <tr key={job.id} className="hover:bg-indigo-50/20 transition-all duration-500 group">
                  <td className="p-10">
                    <div className="flex items-center gap-8">
                      <div className="w-20 h-20 rounded-2xl bg-[#1E1B4B] border border-transparent flex items-center justify-center text-[#E5E7EB] font-black text-3xl shrink-0 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-2xl transition-all shadow-sm">
                        {job.company?.[0] || 'J'}
                      </div>
                      <div>
                        <div className="font-black text-3xl text-[#E5E7EB] mb-2 tracking-tighter group-hover:text-indigo-600 transition-colors uppercase">{job.title}</div>
                        <div className="flex items-center gap-5 text-sm text-[#E5E7EB]/50 font-black uppercase tracking-widest leading-none italic opacity-70">
                           <span className="flex items-center gap-2 text-indigo-600"><Briefcase size={16}/> {job.company}</span>
                           <span className="opacity-30">|</span>
                           <span>{job.location}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-10 align-middle">
                     <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-emerald-50 text-emerald-600 text-[0.7rem] font-black border border-emerald-100 uppercase tracking-widest shadow-sm italic">
                        <CheckCircle size={16}/> ACTIVE NODE
                     </div>
                  </td>
                  <td className="p-10 align-middle">
                    <span className="font-black text-[#E5E7EB] bg-[#1E1B4B] px-5 py-3 rounded-2xl text-lg border border-transparent shadow-sm tracking-tighter">
                      {job.salary}
                    </span>
                  </td>
                  <td className="p-10 align-middle text-right">
                     <div className="flex justify-end gap-4 opacity-50 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleDelete(job.id)} className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent text-[#E5E7EB]/50 hover:border-rose-200 hover:text-rose-500 transition-all shadow-sm flex items-center justify-center active:scale-95 group/btn">
                           <Trash2 size={24} className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                        <button className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent text-[#E5E7EB]/50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm flex items-center justify-center active:scale-95 group/btn">
                           <Edit size={24} className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                     </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="4" className="p-48 text-center bg-[#0F172A]/30">
                  <div className="flex flex-col items-center justify-center opacity-30 italic">
                    <Briefcase size={100} className="text-slate-200 mb-10" />
                    <div className="text-[#E5E7EB]/50 font-black text-4xl tracking-tighter uppercase mb-2">Workspace Zero</div>
                    <div className="text-[#E5E7EB]/30 font-bold uppercase tracking-widest text-xs">No active nodes detected in current grid</div>
                  </div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
