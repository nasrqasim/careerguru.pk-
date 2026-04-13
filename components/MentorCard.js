"use client";

import { useState } from "react";
import { MessageSquare, Mail, Award, CheckCircle, User, Zap, Sparkles, X, Send, Loader2 } from "lucide-react";

export default function MentorCard({ mentor }) {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleConnect = (e) => {
    e.preventDefault();
    setFormData({ ...formData, message: `Hi, I'd like to connect with ${mentor.name} (${mentor.field}) on CareerGuru Pakistan.` });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const res = await fetch("https://formspree.io/f/xrerzyjj", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          mentor_name: mentor.name,
          mentor_field: mentor.field,
          _subject: `CareerGuru: ${formData.name} wants to connect with ${mentor.name}`,
        }),
      });

      if (res.ok) {
        setSent(true);
        setTimeout(() => {
          setShowModal(false);
          setSent(false);
          setFormData({ name: "", email: "", message: "" });
        }, 2500);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      alert("Network error. Please check your connection.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="relative group bg-[#131127] border border-white/5 p-10 rounded-[2.5rem] hover:border-[#6366F1]/40 transition-all duration-700 hover:-translate-y-1.5 flex flex-col h-full overflow-hidden text-center z-20 shadow-2xl">
        
        {/* Decorative Aura */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#6366F1]/5 rounded-full blur-[80px] -z-10"></div>

        <div 
          className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-xl mx-auto mb-10 flex items-center justify-center text-[#E5E7EB] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-500 transform group-hover:rotate-6"
        >
          <User size={32} />
        </div>

        <div className="flex flex-col flex-grow items-center">
           <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#E5E7EB] tracking-tight mb-2 group-hover:text-white transition-colors">
                {mentor.name}
              </h3>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#6366F1]/10 text-[#A78BFA] text-[0.6rem] font-bold uppercase tracking-wider rounded-full border border-[#6366F1]/20">
                 <Sparkles size={12} className="fill-[#A78BFA]" /> {mentor.field}
              </div>
           </div>

           <div className="flex justify-center items-center gap-2 text-[#E5E7EB]/40 font-bold text-[0.65rem] uppercase tracking-widest mb-8 pb-4 border-b border-white/5 w-full">
              <Award size={16} className="text-[#6366F1]" /> {mentor.experience} Exp.
           </div>

           <p className="text-[#E5E7EB]/60 text-lg font-normal leading-relaxed mb-10 flex-grow italic">
              &quot;{mentor.bio}&quot;
           </p>
        </div>

        <div className="mt-auto">
          <button 
            onClick={handleConnect}
            className="inline-flex items-center justify-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white py-4 px-8 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 no-underline w-full cursor-pointer border-none"
          >
            <Mail size={20}/> Connect
          </button>
        </div>
      </div>

      {/* ═══ CONTACT MODAL ═══ */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
          
          {/* Modal Content */}
          <div 
            className="relative w-full max-w-lg bg-[#1E1B4B] border border-[#6366F1]/30 rounded-[2rem] shadow-2xl overflow-hidden z-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-8 pb-0 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-black text-white tracking-tight mb-1">
                  Connect with {mentor.name}
                </h3>
                <p className="text-[#A78BFA] text-sm font-bold">{mentor.field}</p>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {sent ? (
              /* Success State */
              <div className="p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6 animate-bounce">
                  <CheckCircle size={40} className="text-emerald-400" />
                </div>
                <h4 className="text-2xl font-black text-white mb-2">Message Sent!</h4>
                <p className="text-white/50 font-medium">We&apos;ll get back to you shortly.</p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="space-y-2">
                  <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white outline-none focus:border-[#6366F1] transition-all placeholder-white/20"
                    placeholder="Enter your full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white outline-none focus:border-[#6366F1] transition-all placeholder-white/20"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white outline-none focus:border-[#6366F1] transition-all resize-none placeholder-white/20"
                    placeholder="Describe what you'd like to discuss..."
                  />
                </div>

                <button 
                  type="submit"
                  disabled={sending}
                  className="w-full bg-[#6366F1] hover:bg-[#4F46E5] disabled:bg-[#6366F1]/50 text-white py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-3 active:scale-95 cursor-pointer border-none shadow-xl disabled:cursor-not-allowed"
                >
                  {sending ? (
                    <><Loader2 size={20} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={20} /> Send Message</>
                  )}
                </button>

                <p className="text-center text-[0.6rem] text-white/30 uppercase tracking-widest font-bold">
                  Powered by Formspree • Messages go directly to CareerGuru
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
