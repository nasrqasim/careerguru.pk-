"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import {
  Briefcase,
  Users,
  Compass,
  ArrowLeft,
  LayoutGrid,
  Settings,
  CircleUser,
  MonitorPlay,
  LogOut
} from "lucide-react";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  // Route protection - ONLY ADMINS can see the Dashboard Panel
  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        router.push("/resumes/create");
      }
    }
  }, [user, loading, router]);

  if (loading || (!user || user.role !== "admin")) {
    return <div className="min-h-screen flex items-center justify-center bg-[#0F172A]"><div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div></div>;
  }

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: <LayoutGrid size={22} /> },
    { name: "Manage Jobs", href: "/dashboard/jobs", icon: <Briefcase size={22} /> },
    { name: "Manage Mentors", href: "/dashboard/mentors", icon: <Users size={22} /> },
    { name: "Manage Careers", href: "/dashboard/careers", icon: <Compass size={22} /> },
    { name: "Manage Courses", href: "/dashboard/courses", icon: <MonitorPlay size={22} /> },
    { name: "Super Admin Engine", href: "/admin", icon: <Settings size={22} /> },
  ];

  return (
    <div className="flex min-h-screen bg-[#0F172A]">
      {/* 📋 PREMIUM SIDEBAR */}
      <aside className="w-[320px] bg-[#1E1B4B] border-r border-transparent fixed h-screen flex flex-col shadow-2xl z-50">
        
        <div className="p-10 pb-12">
          <Link href="/" className="flex items-center gap-3 no-underline group text-decoration-none">
            <div className="w-12 h-12 rounded-[1.2rem] bg-indigo-600 flex items-center justify-center text-white shadow-xl group-hover:bg-[#0F172A] transition-all duration-500 transform group-hover:rotate-6">
               <Briefcase size={24} className="fill-white" />
            </div>
            <span className="text-3xl font-black text-[#E5E7EB] tracking-tighter">
              CG<span className="text-indigo-600">Admin</span>
            </span>
          </Link>
        </div>

        <nav className="flex-1 px-8 flex flex-col gap-3">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-6 py-5 rounded-[1.5rem] text-[1rem] font-black transition-all duration-300 relative group/item text-decoration-none ${
                  isActive 
                    ? "bg-[#0F172A] text-white shadow-2xl shadow-slate-950/20 translate-x-1" 
                    : "text-[#E5E7EB]/50 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                <div className={`${isActive ? "text-indigo-400" : "text-[#E5E7EB]/30 group-hover/item:text-indigo-600"} transition-colors`}>
                  {item.icon}
                </div>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-10 border-t border-[#6366F1]/10">
          <div className="flex items-center gap-4 mb-10 p-5 rounded-3xl bg-[#0F172A] border border-transparent">
             <div className="w-12 h-12 rounded-2xl bg-[#1E1B4B] border border-[#6366F1]/30 flex items-center justify-center shadow-sm">
                <CircleUser size={28} className="text-indigo-600" />
             </div>
             <div>
                <div className="font-black text-[#E5E7EB] text-sm tracking-tight mb-0.5 leading-none">Admin Agent</div>
                <div className="text-[0.6rem] text-emerald-600 font-black uppercase tracking-widest leading-none mt-1">Status: SYNCED</div>
             </div>
          </div>
          
          <Link
            href="/"
            className="flex items-center gap-3 text-[#E5E7EB]/50 hover:text-indigo-600 font-black transition-all px-2 text-xs uppercase tracking-widest text-decoration-none"
          >
            <ArrowLeft size={16} />
            Exit Terminal
          </Link>
        </div>
      </aside>

      {/* 🖥️ MAIN VIEWPORT */}
      <main className="ml-[320px] flex-1 min-h-screen">
        <header className="h-24 bg-[#1E1B4B]/80 backdrop-blur-3xl border-b border-[#6366F1]/10 sticky top-0 z-40 flex items-center justify-between px-16">
           <div>
              <span className="text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.5em]">Global Control Layer</span>
           </div>
           <div className="flex items-center gap-8">
              <div className="flex gap-2">
                 <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-indigo-500/30"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-[#6366F1]/10"></div>
              </div>
              <button 
                 onClick={() => {
                   fetch("/api/auth/logout", { method: "POST" }).finally(() => router.push("/auth/login"));
                 }}
                 className="text-[#E5E7EB]/50 hover:text-rose-500 transition-colors"
              >
                 <LogOut size={24} />
              </button>
           </div>
        </header>

        <div className="p-16 lg:p-24 max-w-7xl mx-auto animate-in fade-in duration-700">
          {children}
        </div>
      </main>
    </div>
  );
}
