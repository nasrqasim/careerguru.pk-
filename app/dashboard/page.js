"use client";

import { useAuth } from "@/lib/AuthContext";
import { 
  TrendingUp, 
  Briefcase, 
  Users, 
  Compass, 
  Star,
  Activity,
  ArrowUpRight,
  Clock,
  Plus,
  MonitorPlay,
  Zap,
  ShieldCheck
} from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function DashboardOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    jobs: 0,
    mentors: 0,
    careers: 0,
    courses: 0,
    assessments: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [jobsRes, mentorsRes, careersRes, coursesRes] = await Promise.all([
          fetch("/api/jobs"),
          fetch("/api/mentors"),
          fetch("/api/careers"),
          fetch("/api/courses")
        ]);
        const [jobs, mentors, careers, courses] = await Promise.all([
          jobsRes.json(),
          mentorsRes.json(),
          careersRes.json(),
          coursesRes.json()
        ]);
        setStats({
          jobs: Array.isArray(jobs) ? jobs.length : 0,
          mentors: Array.isArray(mentors) ? mentors.length : 0,
          careers: Array.isArray(careers) ? careers.length : 0,
          courses: Array.isArray(courses) ? courses.length : 0,
          assessments: 124
        });
      } catch (err) {
        console.error("Failed to fetch dashboard stats", err);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: "Detected Jobs", count: stats.jobs, icon: <Briefcase size={28}/>, href: "/dashboard/jobs", color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100" },
    { label: "Expert Masters", count: stats.mentors, icon: <Users size={28}/>, href: "/dashboard/mentors", color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
    { label: "Neural Trajectories", count: stats.careers, icon: <Compass size={28}/>, href: "/dashboard/careers", color: "text-[#A78BFA]", bg: "bg-[#6366F1]/10", border: "border-[#6366F1]/20" },
    { label: "Learning Modules", count: stats.courses, icon: <MonitorPlay size={28}/>, href: "/dashboard/courses", color: "text-violet-600", bg: "bg-violet-50", border: "border-violet-100" },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
           <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-4 block">System Control Center</span>
           <h1 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-[0.85] mb-4 italic">Welcome, <br/> <span className="text-indigo-600">{user?.name || "Architect"}</span>.</h1>
           <p className="text-[#E5E7EB]/70 text-xl md:text-2xl font-medium italic opacity-80">Monitoring the CareerGuru Pakistan deployment infrastructure.</p>
        </div>
        <div className="flex gap-4">
           <Link href="/dashboard/jobs/new" className="bg-[#0F172A] hover:bg-indigo-600 text-white py-6 px-12 rounded-[2rem] shadow-2xl font-black text-xl transition-all active:scale-95 flex items-center gap-4 text-decoration-none">
             <Plus size={28} /> Initialize Ops
           </Link>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {statCards.map((stat, i) => (
          <Link key={i} href={stat.href} className="bg-[#1E1B4B] border border-transparent p-12 flex flex-col justify-between hover:-translate-y-2 hover:shadow-4xl transition-all duration-700 rounded-[3rem] group relative text-decoration-none">
            <div className="flex justify-between items-start mb-12">
              <div className={`w-16 h-16 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shadow-sm border ${stat.border} group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                {stat.icon}
              </div>
              <ArrowUpRight size={28} className="text-slate-200 group-hover:text-indigo-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </div>
            <div>
              <div className="text-6xl font-black text-[#E5E7EB] tracking-tighter mb-2 leading-none">{stat.count}</div>
              <div className="text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-widest">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 mb-24">
        {/* Recent Activity */}
        <div className="xl:col-span-2 bg-[#1E1B4B] border border-transparent p-16 rounded-[4rem] shadow-4xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[100px] opacity-40"></div>
          <div className="flex justify-between items-center mb-16 border-b border-[#6366F1]/10 pb-10">
            <h3 className="text-4xl font-black text-[#E5E7EB] tracking-tighter flex items-center gap-6 italic">
              <Activity size={40} className="text-indigo-600" />
              Feed Activity
            </h3>
            <button className="text-indigo-600 text-[0.7rem] font-black uppercase tracking-widest hover:text-slate-950 transition-colors bg-indigo-50 px-6 py-3 rounded-xl border border-indigo-100">Audit Stream</button>
          </div>
          
          <div className="flex flex-col gap-12">
            {[
              { title: "Job Node Detected", text: "Systems Limited — Frontend Trainee", time: "2h ago", icon: <Briefcase size={22}/> },
              { title: "Expert Sync Active", text: "Ali Khan (ML Engineer) verified", time: "5h ago", icon: <Users size={22}/> },
              { title: "Trajectory Update", text: "Data Science Roadmap 2025 v4.0", time: "1d ago", icon: <Compass size={22}/> },
              { title: "Neural Spike", text: "12 Assessments completed in current cycle", time: "2d ago", icon: <Zap size={22}/> },
            ].map((activity, i) => (
              <div key={i} className="flex gap-10 items-start group">
                 <div className="w-14 h-14 rounded-2xl bg-[#0F172A] flex items-center justify-center text-[#E5E7EB]/50 shrink-0 border border-transparent group-hover:bg-[#0F172A] group-hover:text-white transition-all duration-500">
                    {activity.icon}
                 </div>
                 <div className="flex-1 pb-10 border-b border-[#6366F1]/10 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-3">
                       <span className="font-black text-slate-950 text-2xl tracking-tighter group-hover:text-indigo-600 transition-colors">{activity.title}</span>
                       <span className="flex items-center gap-2 text-[0.6rem] font-black text-[#E5E7EB]/50 bg-[#0F172A] px-4 py-1.5 rounded-xl border border-transparent uppercase tracking-widest"><Clock size={14}/> {activity.time}</span>
                    </div>
                    <p className="text-[#E5E7EB]/70 font-medium text-xl leading-relaxed italic opacity-80">{activity.text}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Commands Panel */}
        <div className="bg-[#0F172A] p-16 rounded-[4rem] shadow-4xl text-white relative overflow-hidden group border border-white/5">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full group-hover:bg-indigo-600/20 transition-all"></div>
           
           <h3 className="text-4xl font-black mb-3 relative z-10 tracking-tighter italic">Terminal</h3>
           <p className="text-[#E5E7EB]/50 font-bold mb-16 relative z-10 text-xl italic opacity-70">"Select sub-routine to execute."</p>
           
           <div className="flex flex-col gap-5 relative z-10">
             {[
               { href: "/dashboard/jobs", label: "Workforce", icon: <Briefcase size={26}/> },
               { href: "/dashboard/mentors", label: "Expert Node", icon: <Users size={26}/> },
               { href: "/dashboard/careers", label: "Neural Path", icon: <Compass size={26}/> },
               { href: "/dashboard/courses", label: "Knowledge", icon: <MonitorPlay size={26}/> },
             ].map((cmd, i) => (
               <Link key={i} href={cmd.href} className="bg-[#1E1B4B]/5 hover:bg-[#1E1B4B]/10 border border-white/5 p-8 rounded-3xl flex items-center justify-between font-black transition-all hover:translate-x-2 group/btn text-decoration-none">
                  <span className="flex items-center gap-6 text-2xl tracking-tighter"><span className="text-indigo-400">{cmd.icon}</span> {cmd.label}</span>
                  <ArrowUpRight size={28} className="text-[#E5E7EB] group-hover/btn:text-white group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-all" />
               </Link>
             ))}
           </div>
           
           <div className="mt-20 pt-12 border-t border-white/5 relative z-10">
              <div className="flex items-center gap-6">
                 <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-600 flex items-center justify-center shadow-2xl">
                    <ShieldCheck size={32} />
                 </div>
                 <div>
                    <div className="text-[0.7rem] font-black uppercase tracking-[0.3em] mb-1.5 opacity-50">Vault Encryption</div>
                    <div className="text-lg font-black text-emerald-400 tracking-widest uppercase">SYMMETRIC SYNC ACTIVE</div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
