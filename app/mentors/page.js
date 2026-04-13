"use client";

import { useState } from "react";
import MentorCard from "@/components/MentorCard";
import { Search, Globe, Users, Star, GraduationCap, Sparkles, Zap, ShieldCheck, TrendingUp, UserCheck } from "lucide-react";
import { fallbackMentors } from "@/lib/data";

export default function MentorsPage() {
  const [mentors, setMentors] = useState(fallbackMentors);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      const filtered = fallbackMentors.filter(m => 
        m.name.toLowerCase().includes(query.toLowerCase()) || 
        m.role.toLowerCase().includes(query.toLowerCase()) ||
        m.company.toLowerCase().includes(query.toLowerCase())
      );
      setMentors(filtered);
      setLoading(false);
    }, 400);
  };

  return (
    <div className="bg-[#1E1B4B] min-h-screen">
      
      {/* 🤝 violet PROFESSIONAL HERO */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[#1E1B4B]">
         <div className="absolute inset-0 z-0">
            <img 
               src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=2850&q=80" 
               alt="Mentorship Sessions" 
               className="w-full h-full object-cover opacity-30 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/90 via-[#6366F1]/80 to-transparent"></div>
         </div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none"></div>

         <div className="container max-w-6xl mx-auto relative z-10 text-center px-6">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#A78BFA] text-xs font-black uppercase tracking-[0.4em] mb-12 shadow-sm">
              <GraduationCap size={16} /> Elite 1% Vetted Experts
            </div>
            
            <h1 className="text-6xl md:text-[8rem] font-black mb-10 tracking-tighter leading-[0.85] text-white">Elevate via <br className="hidden md:block" /> <span className="text-[#A78BFA] font-black italic">Expertise.</span></h1>
            <p className="text-[#E5E7EB]/70 text-2xl md:text-3xl font-bold mb-16 max-w-4xl mx-auto leading-relaxed">
               Skip decades of trial and error. Connect directly with leaders from <strong className="text-white">top global ecosystems.</strong>
            </p>

            <div className="bg-[#1E1B4B] rounded-[3rem] shadow-4xl p-4 flex flex-col md:flex-row items-center w-full max-w-4xl mx-auto border border-transparent">
               <div className="flex items-center flex-1 px-8 py-5 w-full">
                  <Search size={28} className="text-[#A78BFA] mr-4" />
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Engineering, AI, Product Strategy... " 
                    className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl" 
                  />
              </div>
              <button 
                onClick={handleSearch}
                className="bg-[#6366F1] text-white w-full md:w-auto mt-4 md:mt-0 py-6 px-12 text-xl rounded-[2.5rem] shadow-xl font-black transition-all hover:bg-[#6366F1] active:scale-95 flex items-center justify-center gap-3"
              >
                Sync Now <Zap size={22} className="fill-white" />
              </button>
            </div>
         </div>
      </section>

      {/* 📊 STATS */}
      <section className="py-20 bg-[#1E1B4B] border-b border-transparent">
         <div className="container max-w-7xl px-6 mx-auto flex flex-wrap justify-between items-center gap-12">
            {[
               { l: "Topics Covered", v: "150+", i: <TrendingUp size={24} /> },
               { l: "Session Hours", v: "5,000+", i: <Globe size={24} /> },
               { l: "Satisfaction", v: "4.9/5", i: <Star size={24} /> },
               { l: "Vetting Rate", v: "7%", i: <ShieldCheck size={24} /> },
            ].map((s, i) => (
               <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent flex items-center justify-center text-[#A78BFA] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-500">
                     {s.i}
                  </div>
                  <div>
                     <div className="text-3xl font-black text-[#E5E7EB] tracking-tighter">{s.v}</div>
                     <div className="text-[0.6rem] font-black text-[#E5E7EB]/50 uppercase tracking-widest">{s.l}</div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 🧑‍🏫 MENTOR GRID */}
      <section className="py-32 bg-[#1E1B4B]">
        <div className="container max-w-7xl mx-auto px-6">
           <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12 text-center lg:text-left">
               <div>
                  <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Verified Network</span>
                  <h2 className="text-6xl md:text-[5.5rem] font-black text-[#E5E7EB] tracking-tighter leading-[0.9]">Master Your <br/> <span className="text-[#E5E7EB]/30 tracking-tighter italic">Trajectory.</span></h2>
               </div>
              <div className="flex gap-4 p-2 bg-[#1E1B4B] rounded-3xl border border-transparent shadow-xl">
                  <button className="bg-[#6366F1] shadow-xl py-4 px-10 rounded-2xl text-white font-black leading-none text-sm">Featured</button>
                  <button className="py-4 px-10 rounded-2xl text-[#E5E7EB]/50 font-black leading-none text-sm hover:text-[#A78BFA] transition-colors">Availability</button>
              </div>
           </div>

            {loading ? (
              <div className="py-40 flex flex-col items-center justify-center">
                 <div className="w-24 h-24 rounded-3xl bg-[#6366F1]/10 flex items-center justify-center text-[#A78BFA] mb-10 shadow-inner animate-spin">
                   <Users size={40} />
                 </div>
                 <div className="text-[#E5E7EB]/50 font-black text-sm tracking-[0.4em] uppercase">Analyzing Expert Nodes...</div>
              </div>
           ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {mentors.map(mentor => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
             </div>
           )}
        </div>
      </section>

      {/* 🚀 QUICK CTA */}
      <section className="py-32 bg-[#1E1B4B] text-center">
         <div className="container max-w-4xl px-6 mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-10 text-[#E5E7EB] tracking-tighter leading-tight">Architect the <br/> <span className="text-[#A78BFA] italic">Next Peak Era.</span></h2>
            <p className="text-[#E5E7EB]/70 text-xl md:text-2xl mb-16 max-w-2xl mx-auto font-medium leading-relaxed italic">
               "Share your journey, build your legacy, and help us redefine the professional landscape."
            </p>
            <div className="flex flex-wrap justify-center gap-6">
               <button className="bg-[#6366F1] text-white py-6 px-12 text-xl font-black rounded-2xl shadow-xl hover:bg-[#6366F1] transition-all flex items-center gap-3 active:scale-95">
                 <UserCheck size={24} className="text-[#A78BFA]" /> Apply to Mentor
               </button>
               <button className="bg-[#1E1B4B] border border-[#6366F1]/30 text-slate-600 py-6 px-12 text-xl font-black rounded-2xl hover:border-[#6366F1] hover:text-[#A78BFA] transition-all active:scale-95">
                 Expert Benefits
               </button>
            </div>
         </div>
      </section>
    </div>
  );
}
