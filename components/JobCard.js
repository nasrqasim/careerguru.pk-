import { Briefcase, MapPin, ExternalLink, Calendar, DollarSign, Clock, LayoutDashboard, ChevronRight, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function JobCard({ job }) {
  const isInternship = job.type === "Internship" || job.type === "internship";

  return (
    <div className="relative group bg-[#131127] border border-white/5 p-8 md:p-10 rounded-[2.5rem] hover:border-[#6366F1]/40 transition-all duration-700 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10 overflow-hidden z-20 shadow-2xl">
      
      {/* Decorative Gradient Accent */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#6366F1]/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="flex gap-8 items-start md:items-center relative z-10 w-full lg:w-auto">
        {/* Elite Brand Orb */}
        <div className="hidden sm:flex w-20 h-20 shrink-0 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md items-center justify-center text-4xl font-bold text-[#E5E7EB] group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-500 shadow-xl">
          {job.company?.[0] || 'C'}
        </div>

        <div className="flex flex-col gap-4 w-full text-left">
          <div className="flex flex-col gap-2">
             <div className="flex items-center gap-4 flex-wrap">
                <h3 className="text-2xl md:text-3xl font-bold text-[#E5E7EB] tracking-tight group-hover:text-white transition-colors">
                   {job.title}
                </h3>
                {isInternship && (
                   <span className="px-3 py-1 bg-[#6366F1]/10 text-[#A78BFA] text-[0.6rem] rounded-full uppercase tracking-wider font-bold border border-[#6366F1]/20 flex items-center gap-1.5 shadow-sm">
                      <Sparkles size={12} className="fill-[#A78BFA]" /> Neural Trainee
                   </span>
                )}
             </div>
             <div className="flex items-center gap-2 text-[#E5E7EB]/40 font-bold text-[0.65rem] uppercase tracking-[0.15em]">
                <Clock size={14} /> Recently Detected
             </div>
          </div>
          
          <div className="flex flex-wrap gap-4 text-[#E5E7EB]/60 font-medium text-sm">
            <span className="flex items-center gap-2 text-[#E5E7EB]/80 bg-white/5 px-4 py-2 rounded-xl border border-white/5">
               <Briefcase size={18} className="text-[#A78BFA]"/> {job.company}
            </span>
            <span className="flex items-center gap-2 px-1">
               <MapPin size={18} className="text-[#6366F1]"/> {job.location}
            </span>
            <span className="flex items-center gap-2 text-[#A78BFA] bg-[#6366F1]/5 px-4 py-2 rounded-xl border border-[#6366F1]/10 font-bold">
               <DollarSign size={18} /> {job.salary}
            </span>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-auto flex flex-col items-center lg:items-end justify-between shrink-0 gap-6 relative z-10 border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0 lg:pl-12">
        <Link 
          href={`/jobs/${job.id}`} 
          className="inline-flex items-center justify-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white py-4 px-10 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 group/btn no-underline w-full lg:w-48"
        >
          Access
          <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
        <div className="text-[0.65rem] text-[#E5E7EB]/30 flex items-center gap-2 font-bold tracking-widest uppercase">
          <div className="w-2 h-2 rounded-full bg-[#A78BFA] animate-pulse"></div> 
          Node Live
        </div>
      </div>
    </div>
  );
}
