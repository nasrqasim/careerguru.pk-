"use client";

import { useState } from "react";
import CareerCard from "@/components/CareerCard";
import { Compass, Search, Filter, Briefcase, Map, Sparkles, TrendingUp, Globe, Zap, Target, ShieldCheck } from "lucide-react";
import { fallbackCareers } from "@/lib/data";

import { useEffect, useRef } from "react";

function Counter({ end, duration = 2000, suffix = "" }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const startTimeRef = useRef(null);

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = timestamp - startTimeRef.current;
      const percentage = Math.min(progress / duration, 1);
      
      const currentCount = Math.floor(percentage * end);
      if (currentCount !== countRef.current) {
        countRef.current = currentCount;
        setCount(currentCount);
      }

      if (percentage < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function CareersPage() {
  const [careers, setCareers] = useState(fallbackCareers);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      const filtered = fallbackCareers.filter(c => 
        c.title.toLowerCase().includes(query.toLowerCase()) || 
        c.industry.toLowerCase().includes(query.toLowerCase())
      );
      setCareers(filtered);
      setLoading(false);
    }, 400);
  };

  return (
    <div className="bg-[#0F172A] min-h-screen">
      
      {/* 🗺️ LIGHT PROFESSIONAL HERO */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[#1E1B4B] border-b border-white/5 text-center">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2850&q=80')] opacity-5 bg-center bg-cover grayscale"></div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6366F1]/10 rounded-full blur-[150px] pointer-events-none"></div>

         <div className="container max-w-6xl mx-auto relative z-10 px-6">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#A78BFA] text-xs font-bold uppercase tracking-[0.4em] mb-12 shadow-sm">
              <Map size={16} /> Data-Backed Career Trajectories
            </div>

            <h1 className="text-6xl md:text-[8rem] font-bold mb-10 tracking-tighter leading-[0.85] text-[#E5E7EB]">Chart Your <br/> <span className="text-[#A78BFA] tracking-tighter">Peak Path.</span></h1>
            <p className="text-[#E5E7EB]/70 text-2xl md:text-3xl font-normal mb-16 max-w-4xl mx-auto leading-relaxed">
              Access the same mental models and skill roadmaps used by high-performance professionals.
            </p>

            <div className="bg-[#131127] rounded-[3rem] shadow-4xl p-4 flex flex-col md:flex-row items-center w-full max-w-4xl mx-auto border border-white/5">
              <div className="flex items-center flex-1 px-8 py-5 w-full">
                  <Search size={28} className="text-[#A78BFA] mr-4" />
                  <input 
                     type="text" 
                     value={query}
                     onChange={(e) => setQuery(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                     placeholder="DevOps, Product Strategy, Medical... " 
                     className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl" 
                  />
              </div>
              <button onClick={handleSearch} className="bg-[#6366F1] text-white w-full md:w-auto mt-4 md:mt-0 py-6 px-12 text-xl rounded-[2.5rem] shadow-xl font-bold transition-all hover:bg-[#4F46E5] active:scale-95 flex items-center justify-center gap-3">
                Scan Trajectories <Zap size={22} className="fill-white" />
              </button>
            </div>
         </div>
      </section>

      {/* 🛣️ MARKET PULSE BAR */}
      <section className="py-20 bg-[#0F172A] border-b border-white/5">
         <div className="container max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
               { l: "High Demand", v: "Cybersecurity", i: <ShieldCheck size={24} />, isNum: false },
               { l: "Avg Salary Jump", v: 45, i: <TrendingUp size={24} />, isNum: true, suffix: "%" },
               { l: "Global Openings", v: 12000, i: <Globe size={24} />, isNum: true, suffix: "+" },
               { l: "Top Vertical", v: "Fintech", i: <Target size={24} />, isNum: false },
            ].map((s, i) => (
               <div key={i} className="flex items-center gap-6 bg-[#1E1B4B] p-8 rounded-[2rem] border border-white/5 shadow-xl hover:border-[#6366F1]/30 transition-all group">
                  <div className="w-14 h-14 rounded-2xl bg-[#0F172A] border border-white/5 text-[#A78BFA] flex items-center justify-center shadow-lg group-hover:bg-[#6366F1] group-hover:text-white transition-all">
                     {s.i}
                  </div>
                  <div>
                     <div className="text-[0.7rem] font-bold text-[#E5E7EB]/40 uppercase tracking-[0.2em] mb-1">{s.l}</div>
                     <div className="text-2xl font-bold text-[#E5E7EB] tracking-tight">
                        {s.isNum ? <Counter end={s.v} suffix={s.suffix} /> : s.v}
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 🛣️ ROADMAP GRID */}
      <section className="py-32 bg-[#0F172A]">
        <div className="container max-w-7xl mx-auto px-6">
           <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
              <div className="max-w-xl text-center lg:text-left">
                 <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Sector Clusters</span>
                 <h2 className="text-6xl md:text-[5.5rem] font-black text-[#E5E7EB] tracking-tighter leading-[0.9]">Trajectory <br/> <span className="text-[#E5E7EB]/30 tracking-tighter">Blueprints.</span></h2>
              </div>
              
              <div className="w-full lg:w-80">
                 <div className="relative group">
                    <select className="appearance-none bg-[#1E1B4B] border border-[#6366F1]/30 text-[#E5E7EB] rounded-2xl w-full py-5 px-10 font-black shadow-xl outline-none cursor-pointer group-hover:border-[#6366F1] transition-all text-lg">
                       <option>All Verticals</option>
                       <option>Tech & AI</option>
                       <option>Multinational Corp</option>
                       <option>Public Policy</option>
                       <option>Creative Design</option>
                    </select>
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-[#E5E7EB]/50">
                       <Filter size={20} />
                    </div>
                 </div>
              </div>
           </div>

           {loading ? (
             <div className="py-40 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-3xl bg-[#6366F1]/10 flex items-center justify-center text-[#A78BFA] mb-10 shadow-inner animate-spin">
                  <Compass size={40} />
                </div>
                <div className="text-[#E5E7EB]/50 font-black text-sm tracking-[0.4em] uppercase">Generating Trajectories...</div>
             </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {careers.map(career => (
                   <CareerCard key={career.id} career={career} />
                ))}
             </div>
           )}

           {!loading && careers.length === 0 && (
              <div className="py-40 text-center bg-[#1E1B4B] border border-transparent rounded-[3rem] flex flex-col items-center shadow-xl max-w-3xl mx-auto text-[#E5E7EB]/50">
                  <Compass size={64} className="mb-8 opacity-20" />
                  <h3 className="text-3xl font-black text-[#E5E7EB] mb-4 tracking-tighter">Diagnostic Offline.</h3>
                  <p className="text-[#E5E7EB]/70 text-xl font-medium px-12 leading-relaxed">Adjust filters to re-initialize career neural mapping.</p>
              </div>
           )}
        </div>
      </section>
    </div>
  );
}
