"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, MonitorPlay, Award, ArrowRight, CheckCircle2, TrendingUp, BookOpen, Sparkles, Zap, GraduationCap, Users, ChevronDown } from "lucide-react";
import { fallbackCourses } from "@/lib/data";

export default function CoursesPage() {
  const [courses, setCourses] = useState(fallbackCourses);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      const filtered = fallbackCourses.filter(c => {
        const matchQuery = c.title.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase());
        const matchFilter = filter === "All" || (filter === "Free" && c.price === "Free") || (filter === "Paid" && c.price !== "Free");
        return matchQuery && matchFilter;
      });
      setCourses(filtered);
      setLoading(false);
    }, 400);
  };

  const handleFilterChange = (val) => {
    setFilter(val);
    setLoading(true);
    setTimeout(() => {
      const filtered = fallbackCourses.filter(c => {
        const matchQuery = c.title.toLowerCase().includes(query.toLowerCase());
        const matchFilter = val === "All" || (val === "Free" && c.price === "Free") || (val === "Paid" && c.price !== "Free");
        return matchQuery && matchFilter;
      });
      setCourses(filtered);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="bg-[#1E1B4B] min-h-screen">
      
      {/* 🏙️ INDIGO PROFESSIONAL HERO */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[#1E1B4B] border-b border-transparent text-center">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2850&q=80')] opacity-5 bg-center bg-cover grayscale"></div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6366F1]/10 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container max-w-6xl mx-auto relative z-10 px-6">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#A78BFA] text-xs font-black uppercase tracking-[0.4em] mb-12 shadow-sm">
              <BookOpen size={16} /> Elite Educational Infrastructure
            </div>
            
            <h1 className="text-6xl md:text-[8rem] font-black mb-10 tracking-tighter leading-[0.85] text-[#E5E7EB]">Fuel Your <br/> <span className="text-[#A78BFA] tracking-tighter italic font-black">Domain Peak.</span></h1>
            <p className="text-[#E5E7EB]/70 text-2xl md:text-3xl font-bold mb-16 max-w-4xl mx-auto leading-relaxed">
               Access the world's most high-ROI certifications. Curated for <strong className="text-[#E5E7EB] font-black tracking-tight">maximum professional impact.</strong>
            </p>

            <div className="bg-[#1E1B4B] rounded-[3rem] shadow-4xl p-4 flex flex-col md:flex-row items-center w-full max-w-4xl mx-auto border border-transparent group">
              <div className="flex items-center flex-1 px-8 py-5 w-full">
                  <Search size={28} className="text-[#A78BFA] mr-4" />
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Data Engineering, AI Strategy, Web3... " 
                    className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl" 
                  />
              </div>
              <button onClick={handleSearch} className="bg-[#6366F1] text-white w-full md:w-auto mt-4 md:mt-0 py-6 px-12 text-xl rounded-[2.5rem] shadow-2xl font-black transition-all hover:bg-[#4F46E5] active:scale-95 flex items-center justify-center gap-3">
                Scan Academies <Zap size={22} className="fill-white" />
              </button>
            </div>
         </div>
      </section>

      {/* 📊 COURSE STATS BAR */}
      <section className="py-20 bg-[#1E1B4B] border-b border-transparent">
         <div className="container max-w-7xl px-6 mx-auto flex flex-wrap justify-between items-center gap-12">
            {[
               { l: "Global Partners", v: "25+", i: <GraduationCap size={24} /> },
               { l: "Enrolled Now", v: "15,000+", i: <Users size={24} /> },
               { l: "Completion Rate", v: "82%", i: <TrendingUp size={24} /> },
               { l: "Award Badges", v: "500+", i: <Award size={24} /> },
            ].map((s, i) => (
               <div key={i} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent flex items-center justify-center text-[#A78BFA] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-500">
                     {s.i}
                  </div>
                  <div>
                     <div className="text-3xl font-black text-[#E5E7EB] tracking-tighter">{s.v}</div>
                     <div className="text-[0.6rem] font-black text-[#E5E7EB]/50 uppercase tracking-widest leading-none">{s.l}</div>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* 📚 COURSE GRID */}
      <section className="py-32 bg-[#1E1B4B]">
        <div className="container max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12 text-center lg:text-left">
               <div>
                  <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Verified Learning</span>
                  <h2 className="text-6xl md:text-[5.5rem] font-black text-[#E5E7EB] tracking-tighter leading-[0.9]">Skill <br/> <span className="text-[#E5E7EB]/30 tracking-tighter italic">Catalysts.</span></h2>
               </div>
               
               <div className="flex flex-wrap gap-4 justify-center">
                  {["All", "Free", "Paid"].map(f => (
                    <button 
                      key={f}
                      onClick={() => handleFilterChange(f)}
                      className={`py-4 px-8 rounded-2xl font-black text-sm transition-all ${
                        filter === f 
                          ? "bg-[#6366F1] text-white shadow-xl" 
                          : "bg-[#1E1B4B] border border-[#6366F1]/30 text-[#E5E7EB]/60 hover:border-[#6366F1] hover:text-[#A78BFA]"
                      }`}
                    >
                      {f === "Free" ? "🎁 Free" : f === "Paid" ? "💳 Paid" : "📚 All Courses"}
                    </button>
                  ))}
               </div>
            </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {loading ? (
                 <div className="col-span-full py-40 flex flex-col items-center justify-center">
                    <div className="w-24 h-24 rounded-3xl bg-[#6366F1]/10 flex items-center justify-center text-[#A78BFA] mb-10 shadow-inner animate-spin">
                      <MonitorPlay size={40} />
                    </div>
                    <div className="text-[#E5E7EB]/50 font-black text-sm tracking-[0.4em] uppercase">Syncing courses...</div>
                 </div>
              ) : courses.length > 0 ? courses.map((course) => (
                 <div key={course.id} className="group bg-[#131127] border border-white/5 hover:border-[#6366F1] hover:shadow-[0_20px_60px_rgba(99,102,241,0.15)] transition-all duration-700 rounded-[3rem] overflow-hidden flex flex-col hover:-translate-y-2 relative shadow-sm">
                    <div className="h-56 w-full relative overflow-hidden">
                      <img 
                        src={course.imageUrl} 
                        alt={course.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#131127] via-transparent to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <span className={`text-[0.65rem] font-black px-3 py-1.5 rounded-xl shadow-xl tracking-widest uppercase ${
                          course.price === "Free" 
                            ? "bg-emerald-500 text-white" 
                            : "bg-amber-500 text-white"
                        }`}>
                          {course.price === "Free" ? "🎁 FREE" : `💳 ${course.price}`}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <span className="bg-[#1E1B4B]/90 backdrop-blur-sm text-[#A78BFA] text-[0.6rem] font-black px-3 py-1.5 rounded-xl tracking-widest uppercase border border-[#6366F1]/30">{course.level}</span>
                      </div>
                    </div>
                    
                    <div className="p-8 flex flex-col flex-grow">
                      <div className="flex gap-2 mb-3">
                        <span className="px-3 py-1 bg-[#6366F1]/10 text-[#A78BFA] text-[0.6rem] font-black uppercase tracking-widest rounded-lg border border-[#6366F1]/20">{course.category}</span>
                        <span className="px-3 py-1 bg-white/5 text-[#E5E7EB]/50 text-[0.6rem] font-black uppercase tracking-widest rounded-lg">{course.platform}</span>
                      </div>
                      <h3 className="text-xl font-black mb-4 text-[#E5E7EB] leading-tight group-hover:text-[#A78BFA] transition-colors tracking-tight">
                        {course.title}
                      </h3>
                      
                      <div className="flex items-center gap-6 text-[#E5E7EB]/40 text-xs font-bold mb-6 mt-auto">
                        {course.duration && <span className="flex items-center gap-1.5">⏱ {course.duration}</span>}
                        {course.students && <span className="flex items-center gap-1.5">👥 {course.students}</span>}
                      </div>

                      <a href={course.link} target="_blank" rel="noreferrer" className="bg-[#6366F1] hover:bg-[#4F46E5] text-white py-4 px-8 font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 group/btn text-sm">
                         Enroll Now
                         <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    </div>
                 </div>
              )) : (
                 <div className="col-span-full py-40 text-center bg-[#1E1B4B] border border-transparent rounded-[3.5rem] flex flex-col items-center">
                    <MonitorPlay size={64} className="text-slate-100 mb-8" />
                    <h3 className="text-3xl font-black text-[#E5E7EB]/50 tracking-tighter uppercase opacity-30 italic">Library Offline</h3>
                 </div>
              )}
           </div>
        </div>
      </section>

      {/* 🚀 QUICK CTA */}
      <section className="py-40 bg-[#1E1B4B] text-center">
         <div className="container max-w-4xl px-6 mx-auto">
            <h2 className="text-6xl md:text-[6.5rem] font-black mb-12 text-[#E5E7EB] tracking-tighter leading-none italic">Calibrate Your <br/> <span className="text-[#A78BFA] tracking-tighter">Skill Engine.</span></h2>
            <p className="text-[#E5E7EB]/70 text-xl md:text-2xl mb-20 max-w-2xl mx-auto font-medium leading-relaxed italic opacity-80">
               Unsure which path to initialize? Map your profile to the highest-ROI learning paths instantly.
            </p>
            <Link href="/quiz" className="bg-[#6366F1] text-white py-8 px-20 text-2xl font-black rounded-3xl shadow-4xl hover:bg-[#6366F1] transition-all active:scale-95 inline-flex items-center gap-5">
              <Sparkles size={32} className="text-[#A78BFA] fill-blue-400" /> Start Neural Scan
            </Link>
         </div>
      </section>
    </div>
  );
}
