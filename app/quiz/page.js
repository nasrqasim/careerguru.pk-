"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/AuthContext";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  Target,
  ArrowRight,
  Trophy,
  TrendingUp,
  Loader2,
  BrainCircuit,
  Zap,
  ShieldCheck,
  MonitorPlay
} from "lucide-react";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch("/api/quiz");
        const data = await res.json();
        setQuestions(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  const handleSelectOption = (option) => {
    setSelectedOption(option);
  };

  const handleNext = async () => {
    if (!selectedOption) return;

    const newResponses = [
      ...responses,
      {
        questionId: questions[currentStep].id,
        selectedOption,
      },
    ];
    setResponses(newResponses);
    setSelectedOption(null);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitting(true);
      try {
        const res = await fetch("/api/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            responses: newResponses,
            userId: user?.id || null,
          }),
        });
        const data = await res.json();
        setResult(data);
      } catch (error) {
        console.error("Failed to submit quiz:", error);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setSelectedOption(responses[currentStep - 1]?.selectedOption || null);
      setResponses(responses.slice(0, -1));
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setResponses([]);
    setResult(null);
    setSelectedOption(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-indigo-600 flex justify-center items-center py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-indigo-600 to-violet-500 opacity-90"></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-32 h-32 rounded-[2.5rem] bg-white text-indigo-600 flex items-center justify-center mb-10 shadow-4xl animate-pulse">
            <BrainCircuit size={64} />
          </div>
          <p className="text-white font-black text-2xl tracking-[0.4em] uppercase animate-pulse">Initializing Neural Map...</p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex justify-center items-center py-32 px-4">
        <div className="bg-white border border-slate-100 p-20 rounded-[4rem] max-w-2xl text-center flex flex-col items-center shadow-4xl">
          <h2 className="text-5xl font-black text-slate-800 mb-6 tracking-tighter italic">Diagnostic Offline</h2>
          <p className="text-slate-500 text-xl font-medium mb-12 italic">We're updating our career neural network. Please check back shortly.</p>
          <Link href="/" className="bg-slate-900 text-white py-6 px-16 rounded-2xl font-black shadow-xl hover:bg-indigo-600 transition-all text-xl">Return Home</Link>
        </div>
      </div>
    );
  }

  // ─────────── RESULT SCREEN ───────────
  if (result) {
    return (
      <div className="min-h-screen bg-[#f8fafc] py-24 px-4 pb-48">
        <div className="container max-w-5xl mx-auto">
          {/* Header Banner */}
          <div className="bg-slate-950 rounded-[4rem] p-16 md:p-24 text-center mb-16 relative overflow-hidden shadow-4xl border border-white/5">
             <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[150px] opacity-30"></div>
             <div className="relative z-10">
                <div className="w-24 h-24 rounded-3xl bg-indigo-600 flex items-center justify-center text-white mx-auto mb-10 shadow-2xl">
                   <Trophy size={48} className="fill-indigo-300" />
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter text-white leading-[0.85]">Your Career <span className="text-indigo-400">Node</span> is Active.</h1>
                <p className="text-slate-400 text-2xl md:text-3xl font-medium max-w-3xl mx-auto italic leading-relaxed">
                   "Based on {result.totalQuestions} neural markers, we've identified your optimal professional trajectory."
                </p>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
            <div className="flex flex-col gap-12">
               {/* Interests */}
               <div className="bg-white p-12 md:p-16 rounded-[3.5rem] border border-slate-100 shadow-4xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-50"></div>
                 <h2 className="text-4xl font-black text-slate-900 mb-12 tracking-tighter italic border-b border-slate-50 pb-8">Interest Breakdown</h2>
                 <div className="flex flex-col gap-10">
                   {result.scores?.map((s, i) => {
                     const maxScore = result.scores[0]?.score || 1;
                     const pct = Math.round((s.score / maxScore) * 100);
                     return (
                       <div key={i} className="group/bar">
                         <div className="flex justify-between items-center mb-4">
                           <span className="font-black text-slate-900 text-xl tracking-tight uppercase">{s.category}</span>
                           <span className="text-sm font-black text-white bg-indigo-600 px-4 py-1 rounded-xl shadow-lg">{pct}% Match</span>
                         </div>
                         <div className="w-full bg-slate-50 rounded-full h-4 overflow-hidden shadow-inner border border-slate-100">
                           <div className="bg-gradient-to-r from-indigo-600 to-violet-500 h-full rounded-full transition-all duration-[3000ms] ease-out shadow-lg relative overflow-hidden" style={{ width: `${pct}%` }}>
                              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                           </div>
                         </div>
                       </div>
                     );
                   })}
                 </div>
               </div>

               {/* Matches */}
               <div className="flex flex-col gap-12">
                  <div className="px-6 flex items-center justify-between">
                     <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">Optimal Careers</h2>
                     <div className="h-1 w-24 bg-indigo-600 rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {result.recommendedCareers?.map((career, i) => (
                      <div key={career.id} className="group bg-white border border-slate-100 p-10 rounded-[3rem] hover:border-indigo-400 hover:shadow-4xl transition-all duration-700 block">
                         <div className="flex items-center gap-8 flex-col sm:flex-row text-center sm:text-left">
                            <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center text-4xl shadow-2xl text-white group-hover:scale-110 group-hover:rotate-6 transition-all">
                               {career.icon || <Zap size={32} />}
                            </div>
                            <div className="flex-1">
                               <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tighter group-hover:text-indigo-600 transition-colors">{career.title}</h3>
                               <div className="flex items-center justify-center sm:justify-start gap-4">
                                  <span className="text-indigo-600 font-black text-[0.7rem] uppercase tracking-widest bg-indigo-50 px-4 py-1 rounded-lg border border-indigo-100 italic">{career.salaryRange} ROI Potential</span>
                               </div>
                            </div>
                            <Link href={`/careers/${career.id}`} className="w-full sm:w-auto bg-slate-900 text-white font-black py-5 px-10 rounded-2xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 text-sm uppercase tracking-widest flex items-center justify-center gap-3">
                               View Path <ArrowRight size={18} />
                            </Link>
                         </div>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

            <aside className="flex flex-col gap-10 lg:sticky lg:top-32 h-fit">
               <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-4xl text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-40"></div>
                  <div className="w-20 h-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center text-emerald-600 mx-auto mb-8 border border-emerald-100 shadow-sm">
                     <ShieldCheck size={40} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-6 tracking-tighter italic leading-none">Market Sync <br/> Verified</h3>
                  <p className="text-slate-500 font-bold mb-12 leading-relaxed italic opacity-80">Your results are cross-referenced with current demand in Pakistan's tech sectors.</p>
                  <button onClick={resetQuiz} className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-black py-6 rounded-2xl transition-all flex items-center justify-center gap-3 border border-slate-100 active:scale-95">
                     <RotateCcw size={20} /> Retake Assessment
                  </button>
               </div>
               
               <div className="bg-indigo-600 text-white p-12 rounded-[3.5rem] shadow-4xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 blur-3xl group-hover:bg-white/20 transition-all rounded-full"></div>
                  <div className="relative z-10 flex flex-col items-center">
                     <MonitorPlay size={56} className="mb-8 text-white fill-white/20 animate-pulse" />
                     <h3 className="text-3xl font-black mb-4 tracking-tighter italic">Acquire Mastery</h3>
                     <p className="font-bold text-indigo-100/70 mb-10 text-center italic">"Access surgical learning modules for your optimal matches."</p>
                     <Link href="/courses" className="w-full bg-slate-950 text-white py-6 rounded-2xl font-black hover:bg-white hover:text-indigo-600 transition-all text-center shadow-2xl uppercase tracking-widest text-sm">Explore Catalysts</Link>
                  </div>
               </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // ─────────── QUIZ SCREEN ───────────
  const question = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const options = question.options || [];

  return (
    <div className="min-h-screen bg-[#f8fafc] py-24 px-4 pb-48">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col gap-12">
           {/* Progress Unit */}
           <div className="flex flex-col gap-6">
              <div className="flex justify-between items-end px-4">
                 <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-950 rounded-2xl flex items-center justify-center text-white shadow-2xl">
                       <Target size={28} className="text-indigo-400" />
                    </div>
                    <div>
                       <div className="text-[0.6rem] font-black text-indigo-600 uppercase tracking-[0.5em] mb-1">Career Intelligence System</div>
                       <div className="text-2xl font-black text-slate-900 tracking-tighter leading-none italic">Neural Assessment Stage</div>
                    </div>
                 </div>
                 <div className="font-black text-indigo-600 text-2xl tracking-tighter italic">{currentStep + 1} <span className="text-slate-200">/ {questions.length}</span></div>
              </div>
              <div className="w-full bg-white border border-slate-100 rounded-full h-4 p-1 shadow-inner">
                 <div className="bg-indigo-600 h-full rounded-full transition-all duration-1000 ease-out shadow-2xl relative overflow-hidden" style={{ width: `${progress}%` }}>
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                 </div>
              </div>
           </div>

           {/* Core Card */}
           <div className="bg-white p-12 md:p-24 rounded-[4rem] border border-slate-100 shadow-4xl flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-30 group-hover:opacity-50 transition-opacity"></div>
              
              <div className="relative z-10 w-full max-w-4xl">
                 <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-20 tracking-tighter leading-tight italic">
                    "{question.question}"
                 </h2>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
                    {options.map((option, i) => {
                      const isSelected = selectedOption?.text === option.text;
                      return (
                        <button
                          key={i}
                          onClick={() => handleSelectOption(option)}
                          className={`group/opt w-full p-10 rounded-[2.5rem] border-2 flex items-center gap-8 transition-all duration-700 relative overflow-hidden ${
                            isSelected 
                              ? "border-indigo-600 bg-indigo-600 text-white shadow-4xl scale-[1.03] -translate-y-1" 
                              : "border-slate-50 bg-slate-50 text-slate-600 hover:border-indigo-200 hover:bg-white hover:shadow-2xl"
                          }`}
                        >
                          <span className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xl shrink-0 border-2 transition-all duration-500 ${
                            isSelected ? "bg-white border-white text-indigo-600" : "bg-white border-slate-100 text-slate-300"
                          }`}>
                            {String.fromCharCode(65 + i)}
                          </span>
                          <span className="font-black text-2xl tracking-tighter leading-none">
                            {option.text}
                          </span>
                          {isSelected && <div className="absolute right-8 opacity-20"><Zap size={48} className="fill-white" /></div>}
                        </button>
                      );
                    })}
                 </div>
              </div>
           </div>

           {/* Nav */}
           <div className="flex justify-between items-center px-6">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className={`group flex items-center gap-4 font-black text-2xl transition-all ${
                   currentStep === 0 ? "text-slate-200 cursor-not-allowed" : "text-slate-400 hover:text-indigo-600"
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all active:scale-95 ${currentStep === 0 ? 'hidden' : ''}`}>
                   <ChevronLeft size={28} />
                </div>
                {currentStep !== 0 && "Return"}
              </button>

              <button
                onClick={handleNext}
                disabled={!selectedOption || submitting}
                className={`bg-slate-950 hover:bg-indigo-600 text-white py-8 px-20 text-2xl font-black rounded-3xl transition-all shadow-4xl flex items-center gap-5 group active:scale-95 ${
                  !selectedOption ? "opacity-30 cursor-not-allowed pointer-events-none" : ""
                }`}
              >
                {submitting ? (
                  <>
                    <Loader2 size={32} className="animate-spin" /> Syncing Node...
                  </>
                ) : currentStep === questions.length - 1 ? (
                  <>
                    Synthesize Result <Trophy size={32} />
                  </>
                ) : (
                  <>
                    Advance <ChevronRight size={32} className="group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}
