"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import Link from "next/link";
import { ShieldAlert, Users, FileText, ChevronLeft, Loader2, Eye, Clock } from "lucide-react";

export default function SuperAdminDashboard() {
  const { user, loading, token } = useAuth();
  const router = useRouter();
  
  const [usersInfo, setUsersInfo] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;
    
    // Security layer
    if (!user) {
      router.push("/auth/login?redirect=/admin");
      return;
    }
    if (user.role !== "admin") {
      router.push("/dashboard"); // Throw them out if not admin
      return;
    }

    // Load Super Admin Data
    fetch("/api/admin/users", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (data.users) {
           setUsersInfo(data.users);
        } else {
           setError(data.error || "Failed to load data");
        }
      })
      .catch(err => setError("Network Error"))
      .finally(() => setFetching(false));

  }, [user, loading, router, token]);

  if (loading || fetching) {
    return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white"><Loader2 className="animate-spin" size={48} /></div>;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white space-y-4">
        <ShieldAlert size={64} className="text-red-500" />
        <h1 className="text-3xl font-black">{error}</h1>
        <Link href="/" className="text-indigo-400 hover:text-white underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-8 lg:p-16">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex items-center gap-6 pb-8 border-b border-white/10">
           <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
              <ShieldAlert size={32} />
           </div>
           <div>
              <h1 className="text-4xl font-black tracking-tight">Super Admin Nexus</h1>
              <p className="text-slate-400 font-bold tracking-widest uppercase text-xs mt-2">Classified Operations Dashboard</p>
           </div>
        </div>

        {/* Global Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col gap-4">
              <Users className="text-indigo-400" size={24} />
              <div>
                 <p className="text-4xl font-black">{usersInfo.length}</p>
                 <p className="text-slate-400 text-xs font-bold tracking-widest uppercase mt-1">Total Users</p>
              </div>
           </div>
           <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col gap-4">
              <FileText className="text-emerald-400" size={24} />
              <div>
                 <p className="text-4xl font-black">{usersInfo.filter(u => u.resume).length}</p>
                 <p className="text-slate-400 text-xs font-bold tracking-widest uppercase mt-1">CVs Created</p>
              </div>
           </div>
        </div>

        {/* User Logs Table */}
        <div className="bg-slate-800/50 rounded-3xl border border-white/5 overflow-hidden">
           <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-xl font-bold">User Database Logs</h2>
           </div>
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-black/20 text-xs uppercase tracking-widest text-slate-500">
                       <th className="p-6 font-black">Identity</th>
                       <th className="p-6 font-black">Contact</th>
                       <th className="p-6 font-black">Role</th>
                       <th className="p-6 font-black">CV Status</th>
                       <th className="p-6 font-black text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {usersInfo.map(u => (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                         <td className="p-6">
                            <div className="font-bold">{u.name}</div>
                            <div className="text-xs text-slate-500 mt-1">Joined {new Date(u.createdAt).toLocaleDateString()}</div>
                         </td>
                         <td className="p-6 text-sm text-slate-300">{u.email}</td>
                         <td className="p-6">
                            <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${u.role === 'admin' ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'}`}>
                               {u.role}
                            </span>
                         </td>
                         <td className="p-6">
                            {u.resume ? (
                               <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                                  <FileText size={14} /> Synced
                                  <span className="text-slate-500 font-normal ml-2 hidden lg:inline-flex items-center gap-1">
                                    <Clock size={12}/> Updated {new Date(u.resume.updatedAt).toLocaleDateString()}
                                  </span>
                               </div>
                            ) : (
                               <span className="text-slate-600 text-xs font-bold tracking-widest uppercase">No CV Data</span>
                            )}
                         </td>
                         <td className="p-6 text-right">
                            {u.resume && (
                              <button className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors">
                                 <Eye size={18} />
                              </button>
                            )}
                         </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

      </div>
    </div>
  );
}
