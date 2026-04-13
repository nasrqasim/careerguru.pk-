"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Counter from "@/components/Counter";
import { 
  Search, 
  Briefcase, 
  Globe, 
  ArrowRight, 
  UserPlus, 
  Quote,
  Users,
  Award,
  Sparkles,
  Zap,
  Target,
  BrainCircuit,
  TrendingUp,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  Building2
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [jobQuery, setJobQuery] = useState("");
  const [locQuery, setLocQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (jobQuery || locQuery) {
       router.push(`/jobs?query=${encodeURIComponent(jobQuery)}&location=${encodeURIComponent(locQuery)}`);
    } else {
       router.push(`/jobs`);
    }
  };

  const categories = [
    { title: "Software Engineering", count: "420+", icon: <BrainCircuit size={32} />, color: "bg-[#6366F1]/10 text-[#A78BFA]" },
    { title: "Product Design", count: "180+", icon: <Sparkles size={32} />, color: "bg-[#6366F1]/10 text-[#A78BFA]" },
    { title: "Data Science", count: "145+", icon: <Target size={32} />, color: "bg-[#6366F1]/10 text-[#A78BFA]" },
    { title: "Digital Marketing", count: "210+", icon: <TrendingUp size={32} />, color: "bg-indigo-500/10 text-indigo-400" },
    { title: "Finance & Fintech", count: "95+", icon: <Award size={32} />, color: "bg-purple-500/10 text-purple-400" },
    { title: "Healthcare Tech", count: "70+", icon: <Zap size={32} />, color: "bg-[#A78BFA]/10 text-[#A78BFA]" },
  ];

  return (
    <div className="bg-[#1E1B4B] w-full min-h-screen">
      
      {/* 🏙️ 1. HIREHUB STYLE HERO SECTION */}
      <section className="relative pt-48 pb-56 overflow-hidden bg-[#1E1B4B]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2850&q=80" 
            alt="CareerGuru Corporate Environment" 
            className="w-full h-full object-cover mix-blend-luminosity opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F172A]/95 via-[#6366F1]/80 to-[#2563EB]/40"></div>
        </div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        
        <div className="container relative z-10 text-center flex flex-col items-center">
          <div className="bg-[#1E1B4B]/10 backdrop-blur-3xl border border-white/20 text-[#E5E7EB] py-3 px-8 rounded-full text-xs font-black tracking-[0.4em] uppercase mb-12 shadow-2xl inline-flex items-center gap-3">
            <Sparkles size={16} className="fill-[#A78BFA]" />
            Empowering Pakistan's Next Generation
          </div>
          
          <h1 className="text-6xl md:text-[7.5rem] font-black mb-10 leading-[0.85] tracking-tighter text-white">
            Find the job that <br/> <span className="text-[#E5E7EB]">fits your life.</span>
          </h1>
          <p className="text-[#E5E7EB]/80 text-xl md:text-2xl mb-16 max-w-3xl mx-auto leading-relaxed font-medium">
             Connect with 5000+ top companies and hire the best talent in Pakistan. <br className="hidden md:block"/> Your next big opportunity is just a search away.
          </p>

          <form onSubmit={handleSearch} className="bg-[#1E1B4B] p-3 rounded-[3rem] shadow-4xl flex flex-col lg:flex-row items-center w-full max-w-5xl mx-auto border border-white/10 group transition-all">
             <div className="flex items-center flex-1 px-8 py-5 w-full border-b lg:border-b-0 lg:border-r border-transparent relative">
                <Search size={24} className="text-[#A78BFA] mr-4 absolute left-8" />
                <input 
                  type="text" 
                  value={jobQuery}
                  onChange={(e) => setJobQuery(e.target.value)}
                  placeholder="Job title or keywords..." 
                  className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl pl-10" 
                />
             </div>
             <div className="flex items-center flex-1 px-8 py-5 w-full relative">
                <MapPin size={24} className="text-[#A78BFA] mr-4 absolute left-8" />
                <input 
                  type="text" 
                  value={locQuery}
                  onChange={(e) => setLocQuery(e.target.value)}
                  placeholder="Location (Lahore, Karachi...)" 
                  className="w-full bg-transparent border-none outline-none text-[#E5E7EB] placeholder-slate-400 font-bold text-xl pl-10" 
                />
             </div>
             <button type="submit" className="bg-[#6366F1] text-white w-full lg:w-auto py-6 px-14 text-xl rounded-[2.5rem] shadow-2xl font-black transition-all hover:bg-[#6366F1] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
               Search Jobs <ArrowRight size={22} />
             </button>
          </form>
          
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-[#E5E7EB]/60 font-bold text-sm uppercase tracking-widest">
             <span>Trending:</span>
             <Link href="/jobs" className="hover:text-white transition-colors underline underline-offset-4">Designer</Link>
             <Link href="/jobs" className="hover:text-white transition-colors underline underline-offset-4">Developer</Link>
             <Link href="/jobs" className="hover:text-white transition-colors underline underline-offset-4">Manager</Link>
          </div>
        </div>
      </section>

      {/* 🌟 SUCCESS RATE STRIP */}
      <section className="bg-[#1E1B4B] relative z-20 -mt-16 mx-4 md:max-w-5xl md:mx-auto rounded-3xl shadow-4xl border border-transparent py-10 px-6">
         <div className="flex flex-col md:flex-row justify-around items-center gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="flex-1 w-full pt-4 md:pt-0">
               <div className="text-5xl md:text-6xl font-black mb-2 tracking-tighter text-[#A78BFA]">
                 <Counter end={2500} suffix="+" />
               </div>
               <div className="text-[#E5E7EB]/50 text-sm font-bold uppercase tracking-widest">Successful Placements</div>
            </div>
            <div className="flex-1 w-full pt-6 md:pt-0">
               <div className="text-5xl md:text-6xl font-black mb-2 tracking-tighter text-[#A78BFA]">
                 <Counter end={300} suffix="+" />
               </div>
               <div className="text-[#E5E7EB]/50 text-sm font-bold uppercase tracking-widest">Partner Companies</div>
            </div>
            <div className="flex-1 w-full pt-6 md:pt-0">
               <div className="text-5xl md:text-6xl font-black mb-2 tracking-tighter text-[#A78BFA]">
                 <Counter end={30} suffix="+" />
               </div>
               <div className="text-[#E5E7EB]/50 text-sm font-bold uppercase tracking-widest">Premium Courses</div>
            </div>
         </div>
      </section>

      {/* 🏙️ 2. COMPANY LOGOS */}
      <section className="py-20 bg-[#1E1B4B] border-b border-transparent">
         <div className="container max-w-7xl px-6">
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-8" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-8" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className="h-8" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-8 pt-2" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg" alt="Slack" className="h-8" />
            </div>
         </div>
      </section>

      {/* 💼 3. CATRGORIES */}
      <section className="py-32 bg-[#1E1B4B]">
        <div className="container max-w-7xl">
           <div className="text-center mb-24 max-w-3xl mx-auto">
              <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Opportunities</span>
              <h2 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter mb-8 italic">Browse by <span className="text-[#A78BFA]">Specialty.</span></h2>
              <p className="text-[#E5E7EB]/70 text-xl font-medium leading-relaxed">
                Connect with the industry leaders in your field and accelerate your career trajectory.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
              {categories.map((cat, i) => (
                <div key={i} className="group cursor-pointer bg-[#1E1B4B] border border-[#6366F1]/30/50 p-12 rounded-[3.5rem] hover:border-[#6366F1] hover:shadow-4xl transition-all duration-700 relative overflow-hidden h-[400px] flex flex-col justify-between">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366F1]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   
                   <div className="relative z-10">
                      <div className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                         {cat.icon}
                      </div>
                      <h3 className="text-3xl font-black text-[#E5E7EB] tracking-tighter mt-10 leading-tight">
                         {cat.title}
                      </h3>
                   </div>
                   
                   <div className="relative z-10 flex items-center justify-between border-t border-[#6366F1]/10 pt-8">
                      <span className="text-[#A78BFA] font-black text-lg">{cat.count} Roles</span>
                      <div className="w-12 h-12 rounded-full bg-[#1E1B4B] flex items-center justify-center group-hover:bg-[#6366F1] group-hover:text-white transition-all">
                         <ArrowRight size={20} />
                      </div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 📝 4. RECENT JOBS */}
      <section className="py-32 bg-[#1E1B4B]">
         <div className="container max-w-7xl px-6">
            <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
               <div className="max-w-xl">
                  <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">New Postings</span>
                  <h2 className="text-5xl md:text-6xl font-black text-[#E5E7EB] tracking-tighter mb-6 italic">Recent <span className="text-[#A78BFA]">Openings.</span></h2>
               </div>
               <Link href="/jobs" className="text-[#A78BFA] font-black flex items-center gap-3 hover:gap-5 transition-all py-3 px-8 rounded-2xl bg-[#6366F1]/10 border border-[#6366F1]/20 uppercase text-xs tracking-widest shadow-sm">
                  View All Open Roles <ArrowRight size={16} />
               </Link>
            </div>

            <div className="grid grid-cols-1 gap-6">
               {[
                 { title: "Senior AI Strategist", company: "Systems Limited", loc: "Lahore", type: "Full-time", sal: "250k - 450k", cat: "Tech" },
                 { title: "Lead Product Designer", company: "Sadapay", loc: "Islamabad", type: "Remote", sal: "200k - 350k", cat: "Design" },
                 { title: "E-commerce Manager", company: "Daraz", loc: "Karachi", type: "Hybrid", sal: "150k - 250k", cat: "Marketing" },
                 { title: "Cloud Architect", company: "10Pearls", loc: "Karachi", type: "Full-time", sal: "300k - 500k", cat: "Infrastructure" }
               ].map((job, i) => (
                 <div key={i} className="group bg-[#1E1B4B] border border-transparent hover:border-[#6366F1] hover:shadow-4xl p-10 rounded-[2.5rem] transition-all duration-700 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex items-center gap-8 w-full md:w-auto">
                       <div className="w-16 h-16 rounded-2xl bg-[#6366F1] text-white flex items-center justify-center font-black text-2xl shadow-xl group-hover:bg-[#6366F1] transition-colors">
                          {job.company[0]}
                       </div>
                       <div>
                          <div className="flex gap-2 mb-2">
                             <span className="px-3 py-1 bg-[#6366F1]/10 text-[#A78BFA] text-[0.6rem] font-black uppercase tracking-widest rounded-lg border border-[#6366F1]/20">{job.cat}</span>
                             <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[0.6rem] font-black uppercase tracking-widest rounded-lg border border-emerald-100">{job.type}</span>
                          </div>
                          <h3 className="text-2xl font-black text-[#E5E7EB] tracking-tighter group-hover:text-[#A78BFA] transition-colors">{job.title}</h3>
                          <div className="flex items-center gap-4 mt-2 text-[#E5E7EB]/50 font-bold text-sm">
                             <span className="flex items-center gap-1.5"><Building2 size={16} className="text-[#A78BFA]"/> {job.company}</span>
                             <span className="flex items-center gap-1.5"><MapPin size={16} /> {job.loc}</span>
                          </div>
                       </div>
                    </div>
                    <div className="flex items-center gap-8 w-full md:w-auto border-t md:border-t-0 md:border-l border-[#6366F1]/10 pt-8 md:pt-0 md:pl-12">
                       <div className="flex flex-col items-center md:items-start flex-1 min-w-[150px]">
                          <span className="text-[#E5E7EB] font-black text-2xl tracking-tighter">PKR {job.sal}</span>
                          <span className="text-[#E5E7EB]/50 text-xs font-black uppercase tracking-[0.2em] mt-1">Monthly Salary</span>
                       </div>
                       <Link href="/jobs" className="bg-[#6366F1] text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#6366F1] shadow-xl transition-all active:scale-95 text-center">
                          Apply Now
                       </Link>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🏙️ 5. HOW IT WORKS */}
      <section className="py-32 bg-[#1E1B4B] border-y border-transparent">
         <div className="container max-w-7xl px-6">
            <div className="text-center mb-24 max-w-2xl mx-auto">
               <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Process</span>
               <h2 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-tight italic">How <span className="text-[#A78BFA]">HireHub</span> Works.</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
               <div className="hidden lg:block absolute top-[20%] left-0 w-full h-1 bg-blue-100 pointer-events-none -z-10"></div>
               {[
                 { t: "Create Account", d: "Initialize your professional node in our talent ecosystem.", icon: <UserPlus size={40}/> },
                 { t: "Neural Match", d: "Our AI scans thousands of roles to find your perfect fit.", icon: <BrainCircuit size={40}/> },
                 { t: "Build Future", d: "Land the role and start your era of excellence.", icon: <Target size={40}/> }
               ].map((step, i) => (
                 <div key={i} className="text-center group bg-[#1E1B4B] p-12 rounded-[3.5rem] border border-transparent shadow-xl hover:shadow-4xl transition-all duration-700">
                    <div className="w-24 h-24 rounded-[2.5rem] bg-[#6366F1] text-white flex items-center justify-center shadow-2xl mx-auto mb-10 group-hover:scale-110 group-hover:rotate-12 transition-all">
                       {step.icon}
                    </div>
                    <div className="text-4xl font-black text-[#E5E7EB] mb-4 opacity-50">0{i+1}</div>
                    <h4 className="text-2xl font-black text-[#E5E7EB] tracking-tight mb-4">{step.t}</h4>
                    <p className="text-[#E5E7EB]/70 font-bold leading-relaxed">{step.d}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🏙️ 6. TESTIMONIALS */}
      <section className="py-32 bg-[#1E1B4B] relative overflow-hidden">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none"></div>
         <div className="container max-w-7xl px-6 mx-auto relative z-10 w-full">
            <div className="text-center mb-20">
               <span className="text-[#A78BFA] font-black text-xs uppercase tracking-[0.5em] mb-4 block">Success Stories</span>
               <h2 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-tight italic">Voices of <br/> <span className="text-[#A78BFA]">Excellence.</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { quote: "HireHub redefined my trajectory in weeks. I found a company that values my expertise and gives me the space to architect excellence.", author: "Ahmed Shah", role: "Principal Engineer @ Sadapay", letter: "A" },
                 { quote: "The mentorship network here is unparalleled. I was able to connect with industry leaders who provided the exact strategic guidance I needed.", author: "Zoya Malik", role: "Product Lead @ Systems Ltd", letter: "Z" },
                 { quote: "From resume mapping to direct interviews, the platform streamlined what is usually a grueling process into a seamless career leap.", author: "Ali Raza", role: "Data Scientist @ Motive", letter: "A" }
               ].map((review, i) => (
                 <div key={i} className="bg-[#1E1B4B] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl group flex flex-col justify-between hover:scale-[1.02] transition-transform duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#6366F1] rounded-full blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative z-10">
                       <Quote size={40} className="text-blue-500/30 mb-8" />
                       <p className="text-xl font-bold tracking-tight leading-relaxed mb-12 italic text-slate-200">
                          "{review.quote}"
                       </p>
                    </div>
                    <div className="flex items-center gap-4 relative z-10">
                       <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center text-2xl font-black shadow-xl">{review.letter}</div>
                       <div>
                          <div className="font-black text-xl tracking-tight">{review.author}</div>
                          <div className="text-[#A78BFA] font-bold text-[0.65rem] uppercase tracking-widest mt-1">{review.role}</div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* 🏙️ 7. FINAL CTA */}
      <section className="py-24 bg-[#6366F1] relative overflow-hidden text-center">
         <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] to-blue-700 opacity-95"></div>
         <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white to-transparent opacity-10"></div>
         
         <div className="container relative z-10 px-6">
            <h2 className="text-6xl md:text-[8rem] font-black text-white tracking-tighter leading-none mb-12">Are you ready to <br/> <span className="text-[#E5E7EB]">scale?</span></h2>
            <div className="flex flex-wrap justify-center gap-6">
               <Link href="/auth/register" className="bg-[#1E1B4B] text-[#A78BFA] py-6 px-16 text-xl font-black rounded-3xl shadow-4xl hover:bg-[#6366F1]/10 hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-4">
                  Register Now <ArrowRight size={24} />
               </Link>
               <Link href="/jobs" className="bg-[#6366F1] text-white py-6 px-16 text-xl font-black rounded-3xl hover:bg-[#1E1B4B] transition-all active:scale-95 flex items-center justify-center gap-4 border border-white/10 shadow-2xl">
                  Search All Jobs <Briefcase size={24} />
               </Link>
            </div>
         </div>
      </section>

    </div>
  );
}
