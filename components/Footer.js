import Link from "next/link";
import { Briefcase, Mail, Phone, MapPin, Globe, Zap, ArrowRight, ShieldCheck, Share2, MessageSquare } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1E1B4B] border-t border-transparent pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#6366F1]/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-5 max-w-md">
            <Link href="/" className="inline-flex items-center gap-3 mb-10 group no-underline">
              <img 
                src="/logo.png" 
                alt="CareerGuru.pk Logo" 
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-[#E5E7EB]/70 text-xl leading-relaxed mb-12 font-medium">
              Empowering Pakistan's next generation with the world's most advanced career ecosystem.
            </p>
            
            <div className="flex items-center gap-4">
               {[
                 { icon: <MessageSquare size={20} />, href: "#" },
                 { icon: <Globe size={20} />, href: "#" },
                 { icon: <Share2 size={20} />, href: "#" },
               ].map((social, i) => (
                 <a key={i} href={social.href} className="w-12 h-12 rounded-xl bg-[#1E1B4B] border border-transparent flex items-center justify-center text-[#E5E7EB]/50 hover:text-[#A78BFA] hover:border-[#6366F1] transition-all shadow-sm">
                   {social.icon}
                 </a>
               ))}
            </div>
          </div>

          <div className="lg:col-span-1"></div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h4 className="font-black text-[#E5E7EB] mb-10 text-xs uppercase tracking-[0.3em] text-[#A78BFA]">Ecosystem</h4>
            <div className="flex flex-col gap-6">
              <Link href="/jobs" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Jobs Feed</Link>
              <Link href="/careers" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Trajectories</Link>
              <Link href="/mentors" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Global Experts</Link>
              <Link href="/courses" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Catalysts</Link>
            </div>
          </div>

          <div className="lg:col-span-2">
             <h4 className="font-black text-[#E5E7EB] mb-10 text-xs uppercase tracking-[0.3em] text-[#A78BFA]">Protocol</h4>
             <div className="flex flex-col gap-6">
               <Link href="/auth/login" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Initialize</Link>
               <Link href="/auth/register" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Register ID</Link>
               <Link href="#" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Privacy</Link>
               <Link href="#" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight text-decoration-none">Terms</Link>
             </div>
          </div>

          <div className="lg:col-span-2">
             <h4 className="font-black text-[#E5E7EB] mb-10 text-xs uppercase tracking-[0.3em] text-[#A78BFA]">Terminal</h4>
             <div className="flex flex-col gap-6">
                <a href="mailto:hello@careerguru.pk" className="text-[#E5E7EB]/70 hover:text-[#A78BFA] transition-all font-bold text-lg tracking-tight flex items-center gap-2 text-decoration-none">
                   <Mail size={18} /> Support Line
                </a>
                <div className="text-[#E5E7EB]/50 font-bold leading-relaxed mt-4">
                   Islamabad, Pakistan <br/> Global Ops Center
                </div>
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-transparent pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[#E5E7EB]/50">
           <p className="font-bold text-sm tracking-widest uppercase">
             © {currentYear} <span className="text-[#E5E7EB]">CareerGuru Operations</span>.
           </p>
           <div className="flex items-center gap-6 text-xs font-black uppercase tracking-widest">
              <span>Secure Layer</span>
              <ShieldCheck className="text-[#A78BFA]" size={18} />
           </div>
        </div>
      </div>
    </footer>
  );
}
