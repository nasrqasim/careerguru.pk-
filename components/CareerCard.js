import Link from "next/link";
import { ArrowRight, TrendingUp, BookOpen, Compass, Sparkles, Target } from "lucide-react";

export default function CareerCard({ career }) {
  return (
    <div className="relative group bg-[#131127] border border-white/5 p-10 rounded-[3rem] hover:border-[#6366F1]/40 transition-all duration-700 hover:-translate-y-1.5 flex flex-col h-full overflow-hidden text-center z-20 shadow-2xl">
      
      {/* Dynamic Background Accents */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6366F1]/5 rounded-full blur-[100px] group-hover:bg-[#6366F1]/10 transition-colors duration-700 -z-10"></div>

      <div 
        className="relative z-10 w-20 h-20 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-[#A78BFA] text-4xl mx-auto mb-10 group-hover:scale-110 group-hover:bg-[#6366F1] group-hover:text-white transition-all duration-500 shadow-xl"
      >
        {career.icon || <Target size={32} />}
      </div>

      <div className="relative z-10 flex-grow flex flex-col items-center">
          <h3 className="text-3xl font-bold text-[#E5E7EB] tracking-tight mb-3 group-hover:text-white transition-colors leading-tight">
            {career.title}
          </h3>
          
          <div className="inline-flex items-center gap-2 px-5 py-1.5 bg-[#6366F1]/10 text-[#A78BFA] text-[0.65rem] font-bold uppercase tracking-[0.2em] rounded-full border border-[#6366F1]/20 mb-8">
             <Sparkles size={12} className="fill-[#A78BFA]" /> Strategic Sector
          </div>

          <p className="text-[#E5E7EB]/60 text-lg font-normal mb-12 leading-relaxed flex-grow line-clamp-3 italic">
            {career.description}
          </p>

          <div className="mt-auto w-full">
            <div className="flex justify-center items-center gap-3 text-[#A78BFA]/80 font-bold text-[0.75rem] uppercase tracking-wider mb-10 pb-6 border-b border-white/5">
               <TrendingUp size={18} className="text-[#6366F1]" /> {career.salaryRange}
            </div>

            <Link href={`/careers/${career.id}`} className="inline-flex items-center justify-center gap-3 bg-[#6366F1] hover:bg-[#4F46E5] text-white py-4 px-10 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 group/btn no-underline w-full">
              Explore Path
              <ArrowRight size={20} className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
      </div>
    </div>
  );
}
