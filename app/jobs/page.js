"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import JobCard from "@/components/JobCard";
import { Search, MapPin, ChevronDown, Briefcase, Filter, Sparkles, TrendingUp, Zap } from "lucide-react";
import { fallbackJobs } from "@/lib/data";

function JobsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams ? searchParams.get("query") || "" : "";
  const initialLoc = searchParams ? searchParams.get("location") || "" : "";

  const [jobs, setJobs] = useState(fallbackJobs);
  const [loading, setLoading] = useState(false);
  const [jobQuery, setJobQuery] = useState(initialQuery);
  const [locQuery, setLocQuery] = useState(initialLoc);
  const [selectedSectors, setSelectedSectors] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  const sectorMap = {
    "Technology": "TechStack",
    "Creative & Design": "Creative",
    "Engineering": "Engineering",
    "Medical & Health": "Medical",
    "Business & Finance": "Business",
    "Government & CSS": "Government",
    "Education": "Education",
  };

  const typeMap = {
    "Full-time": "Full-time",
    "Remote / Global": "Remote",
    "Internship": "Internship",
    "Contract": "Contract",
    "Freelance": "Freelance",
  };

  const toggleSector = (cat) => {
    setSelectedSectors(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleType = (type) => {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const applyFilters = (q, l, sectors, types) => {
    setLoading(true);
    setTimeout(() => {
      const filtered = fallbackJobs.filter(job => {
        const matchQuery = !q || job.title.toLowerCase().includes(q.toLowerCase()) || job.company.toLowerCase().includes(q.toLowerCase());
        const matchLoc = !l || job.location.toLowerCase().includes(l.toLowerCase());
        const matchSector = sectors.length === 0 || sectors.some(s => job.category === sectorMap[s]);
        const matchType = types.length === 0 || types.some(t => job.type.toLowerCase().includes(typeMap[t]?.toLowerCase() || t.toLowerCase()));
        return matchQuery && matchLoc && matchSector && matchType;
      });
      setJobs(filtered);
      setLoading(false);
    }, 350);
  };

  const handleSearch = () => applyFilters(jobQuery, locQuery, selectedSectors, selectedTypes);

  const handleReset = () => {
    setJobQuery("");
    setLocQuery("");
    setSelectedSectors([]);
    setSelectedTypes([]);
    setJobs(fallbackJobs);
  };

  useEffect(() => {
    applyFilters(initialQuery, initialLoc, [], []);
  }, [initialQuery, initialLoc]);

  useEffect(() => {
    applyFilters(jobQuery, locQuery, selectedSectors, selectedTypes);
  }, [selectedSectors, selectedTypes]);

  return (
    <div className="bg-[#0F172A] min-h-screen">
      
      {/* HERO */}
      <section className="relative pt-48 pb-32 overflow-hidden bg-[#0F172A] border-b border-white/5">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2850&q=80')] opacity-[0.03] bg-center bg-cover grayscale"></div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6366F1]/5 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="container relative z-10 text-center max-w-6xl mx-auto px-4">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#A78BFA] text-xs font-black uppercase tracking-[0.4em] mb-12 shadow-sm">
              <Sparkles size={16} className="animate-pulse" /> Precision Market Data
            </div>
            <h1 className="text-6xl md:text-[8rem] font-black mb-10 tracking-tighter leading-[0.8] text-[#E5E7EB]">Find Your <span className="text-[#A78BFA] font-black italic">Next Peak.</span></h1>
            <p className="text-[#E5E7EB]/70 text-2xl md:text-3xl font-bold mb-16 max-w-3xl mx-auto leading-relaxed">
              Verified opportunities at Pakistan&apos;s most innovative tech ecosystems.
            </p>
            
            <div className="bg-[#1E1B4B] rounded-[3rem] shadow-4xl p-4 flex flex-col lg:flex-row items-center w-full max-w-5xl mx-auto border border-transparent group">
              <div className="flex items-center flex-1 px-8 py-5 md:border-r border-transparent w-full">
                  <Search size={28} className="text-[#A78BFA] mr-4" />
                  <input 
                     type="text" 
                     value={jobQuery}
                     onChange={(e) => setJobQuery(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                     placeholder="Engineering, Design, Marketing..." 
                     className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl" 
                  />
              </div>
              <div className="flex items-center flex-1 px-8 py-5 w-full hidden lg:flex">
                  <MapPin size={28} className="text-[#A78BFA] mr-4" />
                  <input 
                     type="text" 
                     value={locQuery}
                     onChange={(e) => setLocQuery(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                     placeholder="Islamabad, Lahore, Remote" 
                     className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl" 
                  />
              </div>
              <button onClick={handleSearch} className="bg-[#6366F1] hover:bg-[#4F46E5] text-white w-full lg:w-auto mt-4 lg:mt-0 py-6 px-14 text-xl rounded-[2.5rem] shadow-2xl font-black transition-all hover:scale-[1.02] active:scale-95">
                Scan Market
              </button>
            </div>
         </div>
      </section>

      <div className="container max-w-7xl mx-auto py-24 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-20 px-6">
        
        {/* MAIN JOB LIST */}
        <div className="flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row justify-between items-end px-4 gap-8">
             <div>
                <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.4em] mb-3 block text-center sm:text-left">Real-time Feed</span>
                <h2 className="text-5xl font-black text-[#E5E7EB] tracking-tighter italic">Verified <span className="text-[#A78BFA]">Roles.</span></h2>
                {(selectedSectors.length > 0 || selectedTypes.length > 0 || jobQuery) && (
                  <p className="text-[#A78BFA]/60 text-sm font-bold mt-2">{jobs.length} result{jobs.length !== 1 ? 's' : ''} found</p>
                )}
             </div>
             <div className="flex items-center gap-4 bg-[#1E1B4B] border border-[#6366F1]/30 px-8 py-4 rounded-2xl shadow-sm text-xs text-[#E5E7EB]/70 font-black tracking-widest uppercase cursor-pointer hover:border-[#6366F1] transition-all">
                Order by: 
                <span className="text-[#A78BFA] flex items-center gap-2">
                   Recent <ChevronDown size={18}/>
                </span>
             </div>
          </div>

          {loading ? (
             <div className="py-40 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-3xl bg-[#6366F1]/10 flex items-center justify-center text-[#A78BFA] animate-spin shadow-inner">
                  <Briefcase size={32} />
                </div>
                <div className="text-[#E5E7EB]/50 font-black text-sm mt-10 tracking-[0.3em] uppercase">Syncing Listings...</div>
             </div>
          ) : jobs.length > 0 ? (
            <div className="flex flex-col gap-8">
              {jobs.map(job => <JobCard key={job.id} job={job} />)}
            </div>
          ) : (
              <div className="py-40 text-center bg-[#1E1B4B] border border-transparent rounded-[3.5rem] flex flex-col items-center shadow-lg">
                 <div className="w-24 h-24 bg-[#0F172A] rounded-full flex items-center justify-center mb-10 border border-transparent">
                   <Briefcase size={40} className="text-slate-200" />
                 </div>
                 <h3 className="text-3xl font-black text-[#E5E7EB] mb-6 tracking-tighter">No jobs found.</h3>
                 <p className="text-[#E5E7EB]/70 text-xl font-medium max-w-sm px-12 leading-relaxed">Try adjusting your filters or search terms.</p>
                 <button onClick={handleReset} className="mt-10 bg-[#6366F1] text-white font-black py-4 px-10 rounded-2xl hover:bg-[#4F46E5] transition-all">Reset Filters</button>
              </div>
            )}
          </div>

        {/* SIDEBAR FILTERS */}
        <aside className="lg:sticky lg:top-32 h-fit space-y-12">
          <div className="bg-[#1E1B4B] border border-transparent p-12 rounded-[3.5rem] shadow-4xl border-t-8 border-t-blue-700">
             <div className="flex items-center gap-5 mb-12 pb-10 border-b border-[#6366F1]/10">
                <div className="w-14 h-14 rounded-2xl bg-[#6366F1] flex items-center justify-center text-white shadow-xl">
                   <Filter size={24} />
                </div>
                <h3 className="text-3xl font-black text-[#E5E7EB] tracking-tighter leading-tight">Elite <br/>Filters</h3>
             </div>
             
             <div className="space-y-12">
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#E5E7EB]/50 mb-8">Work Sectors</h4>
                   <div className="flex flex-col gap-5">
                     {["Technology", "Creative & Design", "Engineering", "Medical & Health", "Business & Finance", "Government & CSS", "Education"].map(cat => (
                       <label key={cat} className="flex items-center gap-5 text-base text-[#E5E7EB] font-bold cursor-pointer hover:text-[#A78BFA] transition-all group">
                         <div className="relative flex-shrink-0">
                            <input
                              type="checkbox"
                              checked={selectedSectors.includes(cat)}
                              onChange={() => toggleSector(cat)}
                              className="peer appearance-none w-6 h-6 border-2 border-[#6366F1]/30 rounded-lg checked:border-[#6366F1] checked:bg-[#6366F1] bg-[#0F172A] transition-all cursor-pointer"
                            />
                            <svg className="absolute inset-0 m-auto w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                         </div>
                         <span className={selectedSectors.includes(cat) ? "text-[#A78BFA]" : ""}>{cat}</span>
                       </label>
                     ))}
                   </div>
                </div>

                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#E5E7EB]/50 mb-8">Role Type</h4>
                   <div className="flex flex-col gap-5">
                     {["Full-time", "Remote / Global", "Internship", "Contract", "Freelance"].map(type => (
                       <label key={type} className="flex items-center gap-5 text-base text-[#E5E7EB] font-bold cursor-pointer hover:text-[#A78BFA] transition-all group">
                         <div className="relative flex-shrink-0">
                            <input
                              type="checkbox"
                              checked={selectedTypes.includes(type)}
                              onChange={() => toggleType(type)}
                              className="peer appearance-none w-6 h-6 border-2 border-[#6366F1]/30 rounded-lg checked:border-[#6366F1] checked:bg-[#6366F1] bg-[#0F172A] transition-all cursor-pointer"
                            />
                            <svg className="absolute inset-0 m-auto w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                         </div>
                         <span className={selectedTypes.includes(type) ? "text-[#A78BFA]" : ""}>{type}</span>
                       </label>
                     ))}
                   </div>
                </div>
             </div>

             {/* Active filter tags */}
             {(selectedSectors.length > 0 || selectedTypes.length > 0) && (
               <div className="mt-8 flex flex-wrap gap-2">
                 {selectedSectors.map(s => (
                   <span key={s} onClick={() => toggleSector(s)} className="bg-[#6366F1]/20 text-[#A78BFA] text-xs font-black px-3 py-1.5 rounded-xl cursor-pointer border border-[#6366F1]/30 hover:bg-rose-500/20 hover:text-rose-400 transition-all">
                     {s} ×
                   </span>
                 ))}
                 {selectedTypes.map(t => (
                   <span key={t} onClick={() => toggleType(t)} className="bg-emerald-500/10 text-emerald-400 text-xs font-black px-3 py-1.5 rounded-xl cursor-pointer border border-emerald-500/20 hover:bg-rose-500/20 hover:text-rose-400 transition-all">
                     {t} ×
                   </span>
                 ))}
               </div>
             )}

             <button onClick={handleReset} className="w-full bg-[#0F172A] text-white font-black py-6 rounded-2xl hover:bg-[#6366F1] transition-all shadow-xl mt-12 text-lg tracking-tight">
               Re-Calibrate
             </button>
          </div>

          {/* INSIGHT CARD */}
          <div className="bg-[#6366F1] p-12 rounded-[3.5rem] text-white shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#1E1B4B]/10 blur-3xl rounded-full"></div>
             <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#1E1B4B]/10 rounded-2xl flex items-center justify-center mb-8 border border-white/20 backdrop-blur-md group-hover:scale-110 transition-transform">
                   <TrendingUp size={32} />
                </div>
                <h3 className="text-2xl font-black mb-4 tracking-tighter leading-tight italic">Industry Trends</h3>
                <p className="text-indigo-100 font-medium mb-10 leading-relaxed italic">&quot;Demand for AI/ML roles has increased by 45% in Pakistan this quarter.&quot;</p>
                <div className="flex flex-col gap-3 w-full capitalize text-xs font-black tracking-widest">
                   <div className="bg-[#1E1B4B]/10 py-4 px-6 rounded-2xl border border-white/5 flex justify-between">
                      <span>Remote Adoption</span>
                      <span className="text-indigo-200">65%</span>
                   </div>
                   <div className="bg-[#1E1B4B]/10 py-4 px-6 rounded-2xl border border-white/5 flex justify-between">
                      <span>Hybrid Models</span>
                      <span className="text-indigo-200">35%</span>
                   </div>
                </div>
             </div>
          </div>
        </aside>

      </div>

      {/* QUICK CTA */}
      <section className="py-32 bg-[#0F172A] border-t border-transparent text-center">
         <div className="container max-w-4xl px-6 mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-10 text-[#E5E7EB] tracking-tighter leading-tight">Secure Your <br/> <span className="text-[#A78BFA] font-black italic">Next Signal.</span></h2>
            <p className="text-[#E5E7EB]/70 text-xl md:text-2xl mb-16 max-w-2xl mx-auto font-medium leading-relaxed italic">
               Join 10k+ professionals receiving curated high-performance board updates daily.
            </p>
            
            <div className="bg-[#1E1B4B] p-2 rounded-[3rem] border border-[#6366F1]/30 flex flex-col sm:flex-row items-center max-w-3xl mx-auto shadow-xl group">
               <input 
                 type="email" 
                 placeholder="your-intel@endpoint.pk" 
                 className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-black text-xl px-10 py-6"
               />
               <button className="bg-[#6366F1] text-white py-6 px-12 text-xl font-black rounded-[2.5rem] shadow-xl hover:bg-[#4F46E5] transition-all w-full sm:w-auto flex items-center justify-center gap-3 active:scale-95">
                 Subscribe <Zap size={22} className="fill-white" />
               </button>
            </div>
         </div>
      </section>

    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0F172A] flex items-center justify-center"><div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <JobsContent />
    </Suspense>
  );
}
