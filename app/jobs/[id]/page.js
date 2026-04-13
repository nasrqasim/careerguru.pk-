"use client";

import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  MapPin, 
  Briefcase, 
  Clock, 
  DollarSign, 
  Calendar, 
  Globe, 
  ChevronRight,
  ShieldCheck,
  Building2,
  Share2,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function JobDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/jobs`)
      .then(res => res.json())
      .then(data => {
        const found = Array.isArray(data) ? data.find(j => j.id === id) : null;
        setJob(found || {
          title: "Senior Product Designer",
          company: "Systems Limited",
          location: "Lahore, Pakistan",
          salary: "150k - 250k PKR",
          type: "Full-time",
          posted: "2 days ago",
          description: "We are looking for a Senior Product Designer to join our core product team. You will be responsible for creating beautiful, high-performance UI and complex systems for global clients. You will work closely with engineering, product management, and other stakeholders to deliver world-class digital experiences.",
          requirements: [
            "5+ years of experience in Product Design",
            "Proficiency in Figma and Adobe Suite",
            "Strong portfolio of SaaS or Utility products",
            "Excellent communication in English"
          ]
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="animate-spin text-cyan-600 font-black">SYNCING...</div></div>;

  return (
    <div className="bg-[#f8fafc] min-h-screen pb-32">
      
      {/* 🏙️ PREMIUM HEADER */}
      <section className="relative pt-48 pb-20 bg-white border-b border-slate-100 overflow-hidden">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-cyan-50 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container max-w-7xl mx-auto relative z-10 px-6">
            <Link 
              href="/jobs"
              className="group inline-flex items-center gap-2 text-slate-500 hover:text-cyan-600 font-black mb-12 text-xs uppercase tracking-[0.2em] transition-all"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Feed
            </Link>
            
            <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center justify-between">
               <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                  <div className="w-24 h-24 rounded-[2rem] bg-slate-900 border border-slate-800 flex items-center justify-center text-4xl font-black text-white shadow-xl flex-shrink-0">
                     {job.company?.[0] || 'C'}
                  </div>
                  <div className="flex flex-col gap-4">
                     <span className="flex items-center gap-2 text-cyan-600 font-black text-xs uppercase tracking-[0.3em] bg-cyan-50 px-4 py-1.5 rounded-full border border-cyan-100 w-max">
                        <Sparkles size={14} className="fill-cyan-600" /> Active Role
                     </span>
                     <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight">{job.title}</h1>
                     <div className="flex flex-wrap gap-6 text-slate-500 font-bold text-lg tracking-tight">
                        <span className="flex items-center gap-2 text-slate-900"><Building2 size={20} className="text-cyan-600"/> {job.company}</span>
                        <span className="flex items-center gap-2"><MapPin size={20}/> {job.location}</span>
                        <span className="flex items-center gap-2 border-l border-slate-200 pl-6"><Clock size={20}/> {job.type}</span>
                     </div>
                  </div>
               </div>

               <div className="flex gap-4 w-full md:w-auto shrink-0">
                  <button className="bg-white border border-slate-200 text-slate-800 p-6 rounded-2xl shadow-sm hover:border-cyan-200 hover:text-cyan-600 transition-all group">
                     <Share2 size={24} className="group-hover:scale-110 transition-transform"/>
                  </button>
                  <a 
                     href={job.applyLink || '#'} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="bg-cyan-600 hover:bg-cyan-700 text-white py-6 px-16 text-xl font-black rounded-2xl shadow-xl w-full md:w-auto flex items-center justify-center gap-3 transition-all hover:-translate-y-1 active:scale-95 no-underline"
                  >
                     Apply for role
                     <ChevronRight size={22} />
                  </a>
               </div>
            </div>
         </div>
      </section>

      <div className="container max-w-7xl mx-auto pt-20 px-6 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
         
         {/* 📝 DESCRIPTION ZONE */}
         <div className="bg-white p-10 md:p-16 rounded-[3rem] border border-slate-100 shadow-4xl flex flex-col gap-16">
            <div className="space-y-8">
               <h2 className="text-3xl font-black text-slate-900 tracking-tighter border-b border-slate-50 pb-6">Mission Overview</h2>
               <p className="text-slate-500 leading-relaxed text-xl font-medium">{job.description}</p>
            </div>
            
            <div className="space-y-8">
               <h2 className="text-3xl font-black text-slate-900 tracking-tighter border-b border-slate-50 pb-6">Phase Objectives</h2>
               <ul className="grid grid-cols-1 gap-4">
                  {(job.requirements || []).map((req, i) => (
                    <li key={i} className="flex items-start gap-4 text-slate-700 text-lg font-bold bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-cyan-200 transition-all hover:bg-white group">
                       <CheckCircle2 size={24} className="text-cyan-600 flex-shrink-0 group-hover:scale-110 transition-transform" /> 
                       <span>{req}</span>
                    </li>
                  ))}
               </ul>
            </div>

            <div className="pt-12 border-t border-slate-50 text-center flex flex-col items-center">
               <a 
                  href={job.applyLink || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-slate-900 hover:bg-cyan-600 text-white py-6 px-16 text-xl font-black shadow-xl rounded-2xl transition-all hover:-translate-y-1 flex items-center gap-4 group active:scale-95 no-underline"
               >
                  Apply Now <ArrowRight className="group-hover:translate-x-2 transition-transform" />
               </a>
               <p className="mt-8 text-xs font-black text-slate-400 tracking-widest uppercase flex items-center gap-2">
                  <Calendar size={16} /> Apply while position is open
               </p>
            </div>
         </div>

         {/* ℹ️ OVERVIEW SIDEBAR */}
         <aside className="flex flex-col gap-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
               <h3 className="text-xl font-black mb-10 text-slate-900 border-b border-slate-50 pb-6 uppercase tracking-widest text-xs opacity-50">Operational Metrics</h3>
               <div className="flex flex-col gap-8">
                  {[
                    { label: "Detected", val: job.posted || "Recent", icon: <Calendar size={20}/> },
                    { label: "Yield Band", val: job.salary, icon: <DollarSign size={20}/> },
                    { label: "Vertical", val: job.type, icon: <Briefcase size={20}/> },
                    { label: "Node Loc", val: job.location, icon: <MapPin size={20}/> },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5 items-center group">
                       <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-cyan-600 group-hover:text-white transition-all shadow-sm">
                          {item.icon}
                       </div>
                       <div>
                          <div className="text-[0.65rem] font-black text-slate-400 tracking-[0.1em] uppercase mb-1">{item.label}</div>
                          <div className="font-black text-slate-800 text-lg tracking-tight">{item.val}</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-slate-950 p-10 rounded-[3rem] shadow-4xl text-center relative overflow-hidden text-white group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/10 blur-3xl rounded-full"></div>
               <div className="relative z-10 flex flex-col items-center">
                  <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 backdrop-blur-md group-hover:scale-105 transition-transform duration-500 shadow-xl">
                     <ShieldCheck size={40} className="text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-black mb-4 tracking-tighter">Secure Protocol</h3>
                  <p className="text-slate-400 leading-relaxed font-bold">Your credentials are processed through a verified recruitment terminal.</p>
               </div>
            </div>
         </aside>

      </div>
    </div>
  );
}
