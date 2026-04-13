"use client";

import { useState, Suspense } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Briefcase, Loader2, Mail, Lock, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";

function LoginContent() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const searchParams = useSearchParams();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.user && data.token) {
        login(data.user, data.token);
        
        // Intelligent branching based on role
        if (data.user.role === 'admin') {
           router.push("/admin");
        } else {
           const finalUrl = searchParams.get('redirect') || "/resumes/create";
           router.push(finalUrl);
        }
      } else {
        setError(data.error || "Invalid credentials. Please verify your email and password.");
        setLoading(false);
      }
    } catch (err) {
      setError("Network Error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col md:flex-row overflow-hidden animate-in fade-in duration-700">
      
      {/* 🚀 LEFT: CINEMATIC BRANDING */}
      <div className="hidden lg:flex lg:w-[60%] bg-slate-900 relative items-center justify-center p-20 overflow-hidden border-r border-white/5">
         <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-indigo-900/40 to-slate-900 opacity-90"></div>
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1500&q=80')] opacity-30 bg-cover bg-center grayscale mix-blend-lustrous"></div>
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[150px] pointer-events-none"></div>
         
         <div className="relative z-10 max-w-2xl">
            <Link href="/" className="inline-flex items-center gap-3 mb-20 bg-white/5 p-4 pr-10 rounded-[2rem] backdrop-blur-3xl border border-white/10 hover:bg-white/10 transition-all group">
               <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-[0_0_30px_rgba(79,70,229,0.5)]">
                 <Briefcase size={28} />
               </div>
               <span className="text-3xl font-black text-white tracking-tighter">
                 CareerGuru<span className="text-indigo-400">.pk</span>
               </span>
            </Link>

            <h1 className="text-7xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-10 drop-shadow-2xl">
               Access Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">Command Center.</span>
            </h1>
            <p className="text-xl text-indigo-100/60 leading-relaxed font-bold max-w-xl">
               Manage elite job applications, global roadmaps, and high-performance mentorship tracks from one unified neural dashboard.
            </p>
            
            <div className="mt-20 flex items-center gap-6">
               <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-black text-white">#0{i}</div>
                  ))}
               </div>
               <div className="text-slate-400 font-bold text-sm tracking-widest uppercase">Connected to 5,000+ Profiles</div>
            </div>
         </div>
      </div>

      {/* 🔐 RIGHT: ULTRA GLASS LOGIN FORM */}
      <div className="flex-1 flex items-center justify-center p-8 sm:p-16 lg:p-24 bg-slate-900 relative">
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div>
         
         <div className="w-full max-w-md relative z-10">
            <div className="lg:hidden flex items-center gap-3 mb-16 justify-center">
               <div className="w-12 h-12 rounded-[1.25rem] bg-indigo-600 flex items-center justify-center text-white shadow-xl">
                 <Briefcase size={24} />
               </div>
               <span className="text-3xl font-black text-white tracking-tighter">
                 CareerGuru<span className="text-indigo-400">.pk</span>
               </span>
            </div>

            <div className="mb-12 text-center lg:text-left">
               <span className="bg-indigo-400/10 text-indigo-400 px-4 py-1.5 rounded-full text-[0.7rem] font-black tracking-[0.3em] uppercase border border-indigo-400/20 mb-6 inline-block">Secure Protocol</span>
               <h2 className="text-5xl font-black text-white tracking-tighter mb-3">Login Securely.</h2>
               <p className="text-slate-500 font-bold text-lg">Initialize your session to continue your trajectory.</p>
            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-6 py-4 rounded-2xl text-sm font-black mb-8 text-center animate-in shake duration-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="group">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 ml-2">Neural Email Identifier</label>
                <div className="relative flex items-center">
                   <Mail size={22} className="absolute left-6 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                   <input 
                    type="email" 
                    required 
                    className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-6 pl-16 pr-6 text-white font-black text-lg focus:bg-white/10 focus:border-indigo-400 focus:ring-4 ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                    placeholder="email@example.pk"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="group">
                <div className="flex justify-between items-center mb-3 ml-2">
                   <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">Access Key</label>
                   <Link href="#" className="text-xs font-black text-indigo-400 hover:text-white transition-colors tracking-widest uppercase">Recover Key</Link>
                </div>
                <div className="relative flex items-center">
                   <Lock size={22} className="absolute left-6 text-slate-600 group-focus-within:text-indigo-400 transition-colors" />
                   <input 
                    type="password" 
                    required 
                    className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-6 pl-16 pr-6 text-white font-black text-lg focus:bg-white/10 focus:border-indigo-400 focus:ring-4 ring-indigo-500/10 outline-none transition-all placeholder:text-slate-600"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="bg-white hover:bg-slate-200 text-slate-900 w-full py-6 rounded-[1.5rem] text-xl font-black flex items-center justify-center gap-3 mt-4 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.3)] transition-all hover:-translate-y-1 active:scale-95 group"
              >
                {loading ? <Loader2 size={26} className="animate-spin" /> : <>Initialize Access <ArrowRight size={26} className="group-hover:translate-x-2 transition-transform" /></>}
              </button>
            </form>

            <div className="mt-16 text-center text-slate-500 font-bold tracking-tight">
               New to the Ecosystem? <Link href="/auth/register" className="text-indigo-400 font-black hover:text-white transition-colors underline decoration-2 underline-offset-8">Register Identity</Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-center gap-3 text-slate-600 font-bold text-xs">
               <ShieldCheck size={16} /> End-to-End Vault Encrypted Session
            </div>
         </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-900 flex items-center justify-center"><div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div></div>}>
      <LoginContent />
    </Suspense>
  );
}
