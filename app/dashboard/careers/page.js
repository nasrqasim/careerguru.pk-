"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, X, Loader2, Check, Compass, TrendingUp, Save, Target, ChevronRight } from "lucide-react";

export default function ManageCareersPage() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCareer, setEditingCareer] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "TechStack",
    salaryRange: "",
    description: "",
    skills: "",
    roadmap: ""
  });

  useEffect(() => {
    fetchCareers();
  }, []);

  async function fetchCareers() {
    setLoading(true);
    try {
      const res = await fetch("/api/careers");
      const data = await res.json();
      setCareers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleOpenModal = (career = null) => {
    if (career) {
      setEditingCareer(career);
      setFormData({
        ...career,
        skills: Array.isArray(career.skills) ? career.skills.join(", ") : career.skills || "",
        roadmap: Array.isArray(career.roadmap) ? career.roadmap.join(", ") : career.roadmap || ""
      });
    } else {
      setEditingCareer(null);
      setFormData({ title: "", category: "TechStack", salaryRange: "", description: "", skills: "", roadmap: "" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      skills: formData.skills.split(",").map(s => s.trim()).filter(s => s),
      roadmap: formData.roadmap.split(",").map(s => s.trim()).filter(s => s)
    };

    const method = editingCareer ? "PUT" : "POST";
    const res = await fetch("/api/careers", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingCareer ? { ...payload, id: editingCareer.id } : payload)
    });

    if (res.ok) {
      setIsModalOpen(false);
      fetchCareers();
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Confirm trajectory deletion? This module will be purged from the neural network.")) return;
    try {
        const res = await fetch(`/api/careers?id=${id}`, { method: "DELETE" });
        if (res.ok) fetchCareers();
    } catch (error) {
        console.error("Delete failed:", error);
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* HEADER ACTIONS */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-10 mb-20 px-4">
        <div>
           <span className="text-indigo-600 font-black text-[0.65rem] uppercase tracking-[0.5em] mb-4 block">Strategic Architecture Layer</span>
           <h1 className="text-5xl md:text-7xl font-black text-[#E5E7EB] tracking-tighter leading-none mb-6 italic">Career <span className="text-indigo-600">Trajectories</span>.</h1>
           <p className="text-[#E5E7EB]/70 text-xl font-medium italic opacity-80">Monitoring <strong className="text-slate-950 font-black">{careers.length} active</strong> roadmaps across the strategic grid.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-[#0F172A] hover:bg-indigo-600 text-white py-6 px-12 rounded-[2rem] shadow-2xl flex items-center justify-center gap-4 font-black text-xl transition-all active:scale-95 group">
          <Plus size={28} className="group-hover:rotate-90 transition-transform duration-700" /> Initialize Path
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="bg-[#1E1B4B] border border-transparent p-4 rounded-[3rem] mb-16 flex flex-col md:flex-row justify-between items-center shadow-4xl group">
         <div className="flex items-center gap-6 flex-1 px-10 py-5 w-full">
            <Search size={28} className="text-[#E5E7EB]/30 group-focus-within:text-indigo-600 transition-colors" />
            <input type="text" placeholder="Search operational roadmaps..." className="border-none outline-none w-full text-[#E5E7EB] placeholder-slate-400 font-black text-2xl bg-transparent tracking-tighter" />
         </div>
      </div>

      {loading ? (
        <div className="py-48 text-center flex flex-col items-center text-[#E5E7EB]/30 font-black tracking-[0.4em] animate-pulse italic">
          <Loader2 className="animate-spin mb-6 text-indigo-600" size={64} />
          SYNCING ROADMAPS STREAM...
        </div>
      ) : (
        <div className="bg-[#1E1B4B] border border-transparent rounded-[3.5rem] overflow-hidden shadow-4xl mb-32 border-t-8 border-t-indigo-600">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A]/70 border-b border-transparent">
                  <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Trajectory Profile</th>
                  <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Vertical</th>
                  <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em]">Yield Band</th>
                  <th className="p-10 text-[0.65rem] font-black text-[#E5E7EB]/50 uppercase tracking-[0.4em] text-right">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {careers.map((career) => (
                  <tr key={career.id} className="hover:bg-indigo-50/20 transition-all duration-500 group">
                    <td className="p-10 align-middle">
                       <div className="flex items-center gap-8">
                          <div className="w-20 h-20 rounded-[1.5rem] bg-[#1E1B4B] border border-transparent text-[#E5E7EB] flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:rotate-6 duration-500">
                             <Target size={32} />
                          </div>
                          <div>
                             <div className="font-black text-3xl text-[#E5E7EB] mb-2 tracking-tighter group-hover:text-indigo-600 transition-colors uppercase italic">{career.title}</div>
                             <div className="text-xs text-[#E5E7EB]/50 font-black uppercase tracking-widest max-w-xs truncate italic opacity-70">{career.description}</div>
                          </div>
                       </div>
                    </td>
                    <td className="p-10 align-middle">
                      <span className="inline-block px-5 py-3 bg-[#1E1B4B] text-[#E5E7EB]/70 font-black text-[0.7rem] uppercase tracking-widest rounded-2xl border border-transparent shadow-sm">
                        {career.category}
                      </span>
                    </td>
                    <td className="p-10 align-middle">
                      <div className="flex items-center gap-3 text-emerald-600 font-black bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 text-[0.7rem] max-w-max shadow-sm uppercase tracking-widest italic">
                         <TrendingUp size={20}/> {career.salaryRange}
                      </div>
                    </td>
                    <td className="p-10 align-middle text-right">
                       <div className="flex justify-end gap-4 opacity-50 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => handleDelete(career.id)} className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent text-[#E5E7EB]/50 hover:border-rose-200 hover:text-rose-500 transition-all shadow-sm flex items-center justify-center active:scale-95 group/btn">
                             <Trash2 size={24} className="group-hover/btn:scale-110 transition-transform" />
                          </button>
                          <button onClick={() => handleOpenModal(career)} className="w-14 h-14 rounded-2xl bg-[#1E1B4B] border border-transparent text-[#E5E7EB]/50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm flex items-center justify-center active:scale-95 group/btn">
                             <Edit2 size={24} className="group-hover/btn:scale-110 transition-transform" />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MODAL (Indigo Design) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/90 backdrop-blur-3xl animate-in fade-in duration-700 px-6 md:px-12">
          <div className="bg-[#1E1B4B] rounded-[4rem] w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-4xl border border-transparent relative animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-12 right-12 p-5 rounded-3xl bg-[#0F172A] hover:bg-rose-50 text-[#E5E7EB]/50 hover:text-rose-500 transition-all z-20 group border border-transparent"
            >
              <X size={32} className="group-hover:rotate-90 transition-transform duration-700" />
            </button>

            <div className="p-16 md:p-24">
               <div className="flex items-center gap-6 mb-16">
                  <div className="w-20 h-20 bg-indigo-50 rounded-[1.5rem] flex items-center justify-center text-indigo-600 shadow-sm border border-indigo-100">
                     <Compass size={40} />
                  </div>
                  <div>
                     <span className="text-[0.7rem] font-black text-indigo-600 uppercase tracking-[0.4em] block mb-2 opacity-70">Architecture Sub-Routine</span>
                     <h2 className="text-4xl md:text-5xl font-black text-[#E5E7EB] tracking-tighter leading-none italic">
                        {editingCareer ? "Modify Trajectory" : "Initialize New Path"}
                     </h2>
                  </div>
               </div>

               <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="md:col-span-2 space-y-4">
                     <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Path Designation</label>
                     <input 
                        required
                        className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 p-8 rounded-3xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] outline-none transition-all text-2xl tracking-tighter"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g. Principal AI Infrastructure Architect"
                     />
                  </div>

                  <div className="space-y-4">
                     <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Estimated Yield Band</label>
                     <input 
                        required
                        className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 p-8 rounded-3xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] outline-none transition-all text-xl tracking-tighter"
                        value={formData.salaryRange}
                        onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                        placeholder="e.g. 350k - 700k PKR"
                     />
                  </div>

                  <div className="space-y-4">
                     <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Operational Vertical</label>
                     <div className="relative">
                        <select 
                           className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 p-8 rounded-3xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] outline-none transition-all appearance-none text-xl tracking-tighter"
                           value={formData.category}
                           onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                           <option>TechStack</option>
                           <option>Creative</option>
                           <option>Management</option>
                           <option>Medical</option>
                           <option>Engineering</option>
                        </select>
                        <ChevronRight size={24} className="absolute right-8 top-1/2 -translate-y-1/2 rotate-90 text-[#E5E7EB]/30 pointer-events-none" />
                     </div>
                  </div>

                  <div className="md:col-span-2 space-y-4">
                     <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Strategic Vision Statement</label>
                     <textarea 
                        required
                        rows={4}
                        className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 p-8 rounded-3xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] outline-none transition-all resize-none text-xl leading-relaxed italic"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Define the scope and impact of this career trajectory..."
                     />
                  </div>

                  <div className="md:col-span-2 space-y-4">
                     <label className="text-[0.7rem] font-black uppercase tracking-[0.4em] text-[#E5E7EB]/50 ml-4">Skill Map Nodes (CSV)</label>
                     <input 
                        className="w-full bg-[#0F172A] border-2 border-[#6366F1]/10 p-8 rounded-3xl font-black text-[#E5E7EB] focus:border-indigo-600 focus:bg-[#1E1B4B] outline-none transition-all text-xl tracking-tighter"
                        value={formData.skills}
                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                        placeholder="React, AWS, Python, Neural Networks, Docker..."
                     />
                  </div>

                  <div className="md:col-span-2 pt-12">
                     <button type="submit" className="w-full bg-[#0F172A] text-white font-black py-8 rounded-[2.5rem] shadow-4xl hover:bg-indigo-600 hover:-translate-y-2 active:scale-95 transition-all text-2xl flex items-center justify-center gap-5 group">
                        <Save size={36} className="group-hover:rotate-[15deg] transition-transform duration-500" /> {editingCareer ? "Commit Changes" : "Initialize Strategic Module"}
                     </button>
                  </div>
               </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
