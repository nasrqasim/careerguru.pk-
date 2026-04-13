"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  Code, 
  Languages, 
  Award, 
  MessageSquare, 
  Download, 
  Plus, 
  Trash2, 
  Eye, 
  Settings,
  ChevronRight,
  ChevronLeft,
  Layout,
  Sparkles
} from "lucide-react";
import Link from "next/link";
import { initialResumeData } from "@/lib/resume-data";

import Script from "next/script";

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [activeSection, setActiveSection] = useState("personal");
  const [showPreview, setShowPreview] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const cvRef = useRef(null);

  const { user, loading, token } = useAuth();
  const router = useRouter();

  // Auth & Load CV
  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/auth/login?redirect=/resumes/create");
      return;
    }

    // Fetch existing CV
    fetch("/api/cv", {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(res => {
        if (res.data) {
          setResumeData(res.data);
        }
      })
      .catch(err => console.error("Error loading CV:", err));
  }, [user, loading, router, token]);

  // Auto-Save CV
  useEffect(() => {
    if (!user || loading) return;

    const timer = setTimeout(() => {
      fetch("/api/cv", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ data: resumeData })
      }).catch(err => console.error("Auto-save failed:", err));
    }, 2000); // 2 second debounce

    return () => clearTimeout(timer);
  }, [resumeData, user, loading, token]);

  const sections = [
    { id: "personal", label: "Identity", icon: <User size={18} /> },
    { id: "education", label: "Education", icon: <BookOpen size={18} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={18} /> },
    { id: "projects", label: "Projects", icon: <Code size={18} /> },
    { id: "skills", label: "Skills", icon: <Settings size={18} /> },
    { id: "languages", label: "Languages", icon: <Languages size={18} /> },
    { id: "certs", label: "Certificates", icon: <Award size={18} /> },
    { id: "recs", label: "Recommendations", icon: <MessageSquare size={18} /> },
    { id: "custom", label: "Custom", icon: <Layout size={18} /> },
  ];

  const [sectionOrder, setSectionOrder] = useState([
    "personal", "education", "experience", "projects", "skills", "languages", "certs", "recs", "custom"
  ]);

  const moveSection = (direction, index) => {
    const newOrder = [...sectionOrder];
    if (direction === "up" && index > 0) {
      [newOrder[index], newOrder[index - 1]] = [newOrder[index - 1], newOrder[index]];
    } else if (direction === "down" && index < newOrder.length - 1) {
      [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
    }
    setSectionOrder(newOrder);
  };

  const handleInputChange = (section, field, value, index = null) => {
    const newData = { ...resumeData };
    if (index !== null) {
      newData[section][index][field] = value;
    } else {
      newData[section][field] = value;
    }
    setResumeData(newData);
  };

  // Compress image on client side before uploading (prevents Vercel body size limits)
  const compressImage = (file, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);
          
          const compressed = canvas.toDataURL("image/jpeg", quality);
          resolve(compressed);
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB raw)
      if (file.size > 5 * 1024 * 1024) {
        alert("Image is too large. Please select an image under 5MB.");
        return;
      }
      
      setIsUploading(true);
      try {
        // Compress image before uploading
        const compressedBase64 = await compressImage(file);
        
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: compressedBase64 })
        });
        const data = await res.json();
        if (data.url) {
          handleInputChange("personalInfo", "image", data.url);
        } else {
          console.error(data.error);
          alert("Failed to upload image. " + (data.error || ""));
        }
      } catch (err) {
        console.error("Upload error:", err);
        alert("Failed to upload image. Please try a smaller image.");
      } finally {
        setIsUploading(false);
      }
    }
  };

  const addItem = (section, defaultValues = {}) => {
    const newData = { ...resumeData };
    const templates = {
      education: { degree: "", institution: "", location: "", startDate: "", endDate: "", field: "", grade: "", thesis: "", website: "" },
      experience: { title: "", company: "", location: "", startDate: "", endDate: "", description: "", address: "" },
      projects: { title: "", description: "", tech: "" },
      languages: { name: "", listening: "", reading: "", writing: "", speaking: "" },
      certifications: { name: "", date: "" },
      recommendations: { name: "", position: "", email: "", phone: "", text: "" },
      customSections: { title: "", content: "" },
    };
    newData[section].push({ ...templates[section], ...defaultValues });
    setResumeData(newData);
  };

  const removeItem = (section, index) => {
    const newData = { ...resumeData };
    newData[section].splice(index, 1);
    setResumeData(newData);
  };

  const handleDownload = () => {
    const originalTitle = document.title;
    // 🔹 Set title to exactly what you want the filename to be
    document.title = `${resumeData.personalInfo.fullName || 'Candidate'} Resume`;
    
    setTimeout(() => {
      window.print();
      document.title = originalTitle;
    }, 100);
  };

  return (
    <div className="bg-[#0F172A] min-h-screen text-white">
      {/* 🛠️ TOP NAV */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-[#1E1B4B]/80 backdrop-blur-xl border-b border-white/5 z-50 px-8 flex items-center justify-between print:hidden">
        <div className="flex items-center gap-4">
          <Link href="/resumes" className="text-white/50 hover:text-white transition-colors">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-xl font-bold tracking-tight">AI Resume <span className="text-[#6366F1]">Builder.</span></h1>
        </div>
        
        <div className="flex items-center gap-4 text-white">
          <button 
            onClick={() => setShowPreview(!showPreview)}
            className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold text-sm"
          >
            <Eye size={18} /> {showPreview ? "Side-by-Side" : "Focus Mode"}
          </button>
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-2.5 bg-[#6366F1] rounded-xl hover:bg-[#4F46E5] transition-all font-bold text-sm shadow-lg shadow-indigo-500/20"
          >
            <Download size={18} /> Save as PDF
          </button>
        </div>
      </nav>

      <div className="pt-20 lg:grid lg:grid-cols-[450px_1fr] min-h-[calc(100vh-80px)]">
        
        {/* 📝 FORM SIDEBAR */}
        <div className="border-r border-white/5 bg-[#0F172A] print:hidden overflow-y-auto max-h-[calc(100vh-80px)]">
          <div className="p-6">
            {/* Section Nav */}
            {/* Section Nav - Upgraded for visibility */}
            <div className="grid grid-cols-3 gap-2 mb-8">
              {sections.map(s => {
                const orderIndex = sectionOrder.indexOf(s.id);
                return (
                  <div key={s.id} className="relative group">
                    <button
                      onClick={() => setActiveSection(s.id)}
                      className={`w-full flex flex-col items-center justify-center gap-2 p-3 rounded-xl transition-all border ${
                        activeSection === s.id 
                        ? "bg-[#6366F1] border-transparent text-white shadow-lg shadow-indigo-500/20" 
                        : "bg-white/5 border-white/5 text-white/50 hover:border-white/20"
                      }`}
                    >
                      {s.icon}
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-center">{s.label}</span>
                    </button>
                    
                    {/* Reorder Controls */}
                    <div className="absolute -top-1 -right-1 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button 
                        onClick={(e) => { e.stopPropagation(); moveSection("up", orderIndex); }}
                        className="bg-zinc-800 p-1 rounded-full border border-white/10 hover:bg-zinc-700 hover:text-[#6366F1]"
                      >
                        <ChevronLeft size={10} className="rotate-90" />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); moveSection("down", orderIndex); }}
                        className="bg-zinc-800 p-1 rounded-full border border-white/10 hover:bg-zinc-700 hover:text-[#6366F1]"
                      >
                        <ChevronRight size={10} className="rotate-90" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* FORM CONTENT */}
            <div className="space-y-8 animate-in fade-in duration-500">
               {activeSection === "personal" && (
                 <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <User className="text-[#6366F1]" /> Personal Identity
                    </h2>
                    <div className="space-y-4">
                       <Input label="Full Name" value={resumeData.personalInfo.fullName} onChange={(val) => handleInputChange("personalInfo", "fullName", val)} />
                       <div className="space-y-2">
                          <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Professional Summary</label>
                          <textarea 
                             className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[120px]"
                             value={resumeData.personalInfo.summary || ""}
                             onChange={(e) => handleInputChange("personalInfo", "summary", e.target.value)}
                             placeholder="Highly motivated IT Expert with experience in..."
                          />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          <Input label="Identity ID (Optional)" value={resumeData.personalInfo.idNum} onChange={(val) => handleInputChange("personalInfo", "idNum", val)} />
                          <Input label="Place of Birth" value={resumeData.personalInfo.pob} onChange={(val) => handleInputChange("personalInfo", "pob", val)} />
                       </div>
                       <Input label="Email Address" value={resumeData.personalInfo.email} onChange={(val) => handleInputChange("personalInfo", "email", val)} />
                       <div className="grid grid-cols-2 gap-4">
                          <Input label="Phone Number" value={resumeData.personalInfo.phone} onChange={(val) => handleInputChange("personalInfo", "phone", val)} />
                          <Input label="LinkedIn URL" value={resumeData.personalInfo.linkedin} onChange={(val) => handleInputChange("personalInfo", "linkedin", val)} />
                       </div>
                       <Input label="Address" value={resumeData.personalInfo.address} onChange={(val) => handleInputChange("personalInfo", "address", val)} />
                       <div className="grid grid-cols-2 gap-4">
                          <Input label="Nationality" value={resumeData.personalInfo.nationality} onChange={(val) => handleInputChange("personalInfo", "nationality", val)} />
                          <Input label="D.O.B" type="date" value={resumeData.personalInfo.dob} onChange={(val) => handleInputChange("personalInfo", "dob", val)} />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Profile Picture</label>
                          <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
                             <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/10 shrink-0">
                                {resumeData.personalInfo.image ? <img src={resumeData.personalInfo.image} className="w-full h-full object-cover" /> : <User size={24} className="text-white/20" />}
                             </div>
                             <div className="flex-grow">
                                <input 
                                   type="file" 
                                   accept="image/*" 
                                   onChange={handleImageUpload}
                                   className="hidden" 
                                   id="pfp-upload" 
                                   disabled={isUploading}
                                />
                                <label 
                                   htmlFor="pfp-upload" 
                                   className={`cursor-pointer text-xs font-bold transition-colors px-4 py-2 rounded-lg ${isUploading ? 'bg-zinc-600 text-zinc-300 cursor-not-allowed' : 'text-[#6366F1] hover:text-[#A78BFA] bg-[#6366F1]/10'}`}
                                >
                                   {isUploading ? "Uploading..." : "Upload Image"}
                                </label>
                                <p className="text-[10px] text-white/30 mt-2 italic">PNG or JPG, max 2MB. Uploads to Cloudinary.</p>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
               )}

               {activeSection === "education" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <BookOpen className="text-[#6366F1]" /> Academic Track
                    </h2>
                    {resumeData.education.map((edu, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("education", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Degree / Program" value={edu.degree} onChange={(val) => handleInputChange("education", "degree", val, i)} />
                         <Input label="Institution" value={edu.institution} onChange={(val) => handleInputChange("education", "institution", val, i)} />
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Start Date" value={edu.startDate} onChange={(val) => handleInputChange("education", "startDate", val, i)} />
                            <Input label="End Date" value={edu.endDate} onChange={(val) => handleInputChange("education", "endDate", val, i)} />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Location" value={edu.location} onChange={(val) => handleInputChange("education", "location", val, i)} />
                            <Input label="Grade" value={edu.grade} onChange={(val) => handleInputChange("education", "grade", val, i)} />
                         </div>
                         <Input label="Field of Study" value={edu.field} onChange={(val) => handleInputChange("education", "field", val, i)} />
                         <Input label="Thesis / Projects" value={edu.thesis} onChange={(val) => handleInputChange("education", "thesis", val, i)} />
                      </div>
                    ))}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       <button onClick={() => addItem("education", { degree: "Matriculation" })} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold text-xs p-2 text-center">
                          <Plus size={16} /> Add Matric
                       </button>
                       <button onClick={() => addItem("education", { degree: "Intermediate" })} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold text-xs p-2 text-center">
                          <Plus size={16} /> Add Intermediate
                       </button>
                       <button onClick={() => addItem("education")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold text-xs p-2 text-center">
                          <Plus size={16} /> Add Custom
                       </button>
                    </div>
                 </div>
               )}

               {activeSection === "experience" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <Briefcase className="text-[#6366F1]" /> Professional Experience
                    </h2>
                    {resumeData.experience.map((exp, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("experience", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Title" value={exp.title} onChange={(val) => handleInputChange("experience", "title", val, i)} />
                         <Input label="Company" value={exp.company} onChange={(val) => handleInputChange("experience", "company", val, i)} />
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Start" value={exp.startDate} onChange={(val) => handleInputChange("experience", "startDate", val, i)} />
                            <Input label="End" value={exp.endDate} onChange={(val) => handleInputChange("experience", "endDate", val, i)} />
                         </div>
                         <Input label="Location" value={exp.location} onChange={(val) => handleInputChange("experience", "location", val, i)} />
                         <Input label="Address (Optional)" value={exp.address} onChange={(val) => handleInputChange("experience", "address", val, i)} />
                         <div className="space-y-2">
                            <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Responsibilities</label>
                            <textarea 
                              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[120px]"
                              value={exp.description}
                              onChange={(e) => handleInputChange("experience", "description", e.target.value, i)}
                            />
                         </div>
                      </div>
                    ))}
                    <button onClick={() => addItem("experience")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Experience Node
                    </button>
                 </div>
               )}

               {activeSection === "projects" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <Code className="text-[#6366F1]" /> Technical Projects
                    </h2>
                    {resumeData.projects.map((proj, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("projects", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Project Title" value={proj.title} onChange={(val) => handleInputChange("projects", "title", val, i)} />
                         <div className="space-y-2">
                            <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Description (One point per line)</label>
                            <textarea 
                              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[120px]"
                              value={proj.description}
                              onChange={(e) => handleInputChange("projects", "description", e.target.value, i)}
                              placeholder="1. Led development...&#10;2. Optimized...&#10;3. Implemented..."
                            />
                         </div>
                      </div>
                    ))}
                    <button onClick={() => addItem("projects")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Project Entry
                    </button>
                 </div>
               )}

               {activeSection === "skills" && (
                 <div className="space-y-8">
                   <h2 className="text-2xl font-bold flex items-center gap-3">
                     <Settings className="text-[#6366F1]" /> Core Competencies
                   </h2>
                   <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                     <p className="text-xs text-white/40 mb-4 uppercase tracking-widest font-bold">Comma separated skills</p>
                     <textarea 
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[200px]"
                        value={resumeData.skills.join(", ")}
                        onChange={(e) => {
                          const skills = e.target.value.split(",").map(s => s.trim());
                          setResumeData({ ...resumeData, skills });
                        }}
                     />
                   </div>
                 </div>
               )}

               {activeSection === "languages" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <Languages className="text-[#6366F1]" /> Communication Protocols
                    </h2>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4">
                       <Input 
                          label="Mother Tongue(s) (Comma separated)" 
                          value={resumeData.motherTongues?.join(", ")} 
                          onChange={(val) => setResumeData({...resumeData, motherTongues: val.split(",").map(s => s.trim())})} 
                       />
                    </div>
                    {resumeData.languages.map((lang, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("languages", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Language (e.g. English)" value={lang.name} onChange={(val) => handleInputChange("languages", "name", val, i)} />
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Listening" value={lang.listening} onChange={(val) => handleInputChange("languages", "listening", val, i)} />
                            <Input label="Reading" value={lang.reading} onChange={(val) => handleInputChange("languages", "reading", val, i)} />
                         </div>
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Writing" value={lang.writing} onChange={(val) => handleInputChange("languages", "writing", val, i)} />
                            <Input label="Speaking" value={lang.speaking} onChange={(val) => handleInputChange("languages", "speaking", val, i)} />
                         </div>
                      </div>
                    ))}
                    <button onClick={() => addItem("languages")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Language Matrix
                    </button>
                 </div>
               )}

               {activeSection === "certs" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <Award className="text-[#6366F1]" /> Certifications
                    </h2>
                    {resumeData.certifications.map((cert, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("certifications", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Certificate Name" value={cert.name} onChange={(val) => handleInputChange("certifications", "name", val, i)} />
                         <Input label="Date Issued" value={cert.date} onChange={(val) => handleInputChange("certifications", "date", val, i)} />
                      </div>
                    ))}
                    <button onClick={() => addItem("certifications")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Certification
                    </button>
                 </div>
               )}

               {activeSection === "recs" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <MessageSquare className="text-[#6366F1]" /> Recommendations
                    </h2>
                    {resumeData.recommendations.map((rec, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("recommendations", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Name" value={rec.name} onChange={(val) => handleInputChange("recommendations", "name", val, i)} />
                         <Input label="Position / Relation" value={rec.position} onChange={(val) => handleInputChange("recommendations", "position", val, i)} />
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Email" value={rec.email} onChange={(val) => handleInputChange("recommendations", "email", val, i)} />
                            <Input label="Phone" value={rec.phone} onChange={(val) => handleInputChange("recommendations", "phone", val, i)} />
                         </div>
                         <div className="space-y-2">
                            <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Recommendation Text (One point per line)</label>
                            <textarea 
                              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[120px]"
                              value={rec.text}
                              onChange={(e) => handleInputChange("recommendations", "text", e.target.value, i)}
                              placeholder="1. He is a multi-talented student...&#10;2. He possesses exceptional qualities..."
                            />
                         </div>
                      </div>
                    ))}
                    <button onClick={() => addItem("recommendations")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Recommendation
                    </button>
                 </div>
               )}

               {activeSection === "custom" && (
                 <div className="space-y-8">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                       <Layout className="text-[#6366F1]" /> Custom Sections
                    </h2>
                    {(resumeData.customSections || []).map((sec, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 space-y-4 relative group">
                         <button onClick={() => removeItem("customSections", i)} className="absolute top-4 right-4 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={18} />
                         </button>
                         <Input label="Section Title (e.g. Publications)" value={sec.title} onChange={(val) => handleInputChange("customSections", "title", val, i)} />
                         <div className="space-y-2">
                            <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">Content (Supports bullets)</label>
                            <textarea 
                              className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none focus:border-[#6366F1] transition-all min-h-[120px]"
                              value={sec.content}
                              onChange={(e) => handleInputChange("customSections", "content", e.target.value, i)}
                              placeholder="Describe your achievements here..."
                            />
                         </div>
                      </div>
                    ))}
                    <button onClick={() => addItem("customSections")} className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/40 hover:text-[#A78BFA] hover:border-[#A78BFA]/40 transition-all flex items-center justify-center gap-2 font-bold">
                       <Plus size={18} /> Add Dynamic Section
                    </button>
                 </div>
               )}

               <div className="pt-12 border-t border-white/5 pb-20">
                  <button 
                    onClick={handleDownload}
                    className="w-full bg-[#6366F1] hover:bg-[#4F46E5] text-white py-6 rounded-[2rem] font-bold text-xl flex items-center justify-center gap-4 transition-all shadow-4xl active:scale-95 group"
                  >
                    <Download size={24} className="group-hover:translate-y-1" /> Finalize & Download PDF
                  </button>
                  <p className="text-center text-[0.65rem] text-white/30 uppercase tracking-[0.2em] mt-6 font-bold">A4 Production Standard • ATS Optimized</p>
               </div>
            </div>
          </div>
        </div>

        {/* 👁️ PREVIEW SIDE */}
        <div className={`bg-[#0F172A] p-12 overflow-y-auto max-h-[calc(100vh-80px)] flex justify-center print:block print:p-0 print:overflow-visible print:max-h-none print:bg-white ${!showPreview ? "hidden lg:flex" : ""}`}>
           <div 
             className="w-full max-w-[210mm] bg-white text-slate-900 shadow-2xl min-h-[297mm] h-fit origin-top transition-transform duration-500 print:shadow-none print:m-0"
             id="resume-content"
             ref={cvRef}
           >
              <EuropassLayout data={resumeData} order={sectionOrder} />
           </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          html, body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 210mm !important;
            height: auto !important;
            overflow: visible !important;
            -webkit-print-color-adjust: exact;
          }
          
          @page {
            size: A4;
            margin: 0mm !important;
          }

          /* Hide everything except the resume content */
          body * {
            visibility: hidden;
          }
          #resume-content, #resume-content * {
            visibility: visible;
          }

          #resume-content {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            right: auto !important;
            bottom: auto !important;
            width: 210mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }

          /* Keep elements from breaking awkwardly */
          .break-inside-avoid {
             break-inside: avoid !important;
             page-break-inside: avoid !important;
          }
          h2, h3 {
             break-after: avoid !important;
             page-break-after: avoid !important;
          }

          /* General hide classes */
          nav, button, footer, .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <div className="space-y-2">
      <label className="text-[0.65rem] font-black uppercase tracking-widest text-white/40">{label}</label>
      <input 
        type={type}
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-sm outline-none focus:border-[#6366F1] transition-all" 
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function EuropassLayout({ data, order = [] }) {
  const { personalInfo, education, experience, projects, skills, languages, certifications, recommendations, customSections, motherTongues } = data;

  const Section = ({ title, children }) => (
    <div className="mb-6 break-inside-avoid">
       {title && (
         <>
           <div className="flex items-center gap-4 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-400 shrink-0"></div>
              <h2 className="text-[10pt] font-black text-zinc-800 uppercase tracking-tight">{title}</h2>
           </div>
           <div className="w-full h-[0.5pt] bg-zinc-300 mb-4"></div>
         </>
       )}
       <div className="pl-6">{children}</div>
    </div>
  );

  const renderSection = (id) => {
    switch(id) {
      case "personal":
        return (
          <section key="personal" className="flex gap-8 mb-8 items-start">
             {/* Profile Picture */}
             <div className="w-28 h-28 rounded-full overflow-hidden border-[1pt] border-zinc-200 shrink-0">
                {personalInfo.image ? <img src={personalInfo.image} className="w-full h-full object-cover" /> : <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-300 uppercase font-black text-2xl">{personalInfo.fullName?.charAt(0) || "N"}</div>}
             </div>
             
             <div className="flex-grow pt-2">
                <h1 className="text-2xl font-black text-zinc-800 uppercase tracking-tight leading-none mb-3">{personalInfo.fullName || "Full Name"}</h1>
                <div className="w-full h-[1.5pt] bg-zinc-400 mb-4"></div>
                
                <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[8pt]">
                   <div className="space-y-1">
                      {personalInfo.idNum && <div className="grid grid-cols-[60pt_1fr] gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">ID:</span> <span className="text-zinc-600">{personalInfo.idNum}</span></div>}
                      {personalInfo.dob && <div className="grid grid-cols-[60pt_1fr] gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Date of birth:</span> <span className="text-zinc-600">{personalInfo.dob}</span></div>}
                      {personalInfo.pob && <div className="grid grid-cols-[60pt_1fr] gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Place of birth:</span> <span className="text-zinc-600">{personalInfo.pob}</span></div>}
                      {personalInfo.nationality && <div className="grid grid-cols-[60pt_1fr] gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Nationality:</span> <span className="text-zinc-600 uppercase tracking-tighter">{personalInfo.nationality}</span></div>}
                   </div>
                   
                   <div className="space-y-1">
                      {personalInfo.phone && <div className="flex gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Phone number:</span> <span className="text-zinc-600">{personalInfo.phone}</span></div>}
                      {personalInfo.email && <div className="flex gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Email address:</span> <a href={`mailto:${personalInfo.email}`} className="text-blue-600 underline font-normal">{personalInfo.email}</a></div>}
                      {personalInfo.website && <div className="flex gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">Website:</span> <a href={personalInfo.website.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-normal">{personalInfo.website}</a></div>}
                      {personalInfo.linkedin && <div className="flex gap-2"><span className="font-bold text-zinc-800 uppercase text-[7pt]">LinkedIn:</span> <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-normal text-[7.5pt]">{personalInfo.linkedin}</a></div>}
                   </div>
                </div>
                
                {personalInfo.address && (
                  <div className="mt-2 text-[8pt] flex gap-2">
                     <span className="font-bold text-zinc-800 uppercase text-[7pt] shrink-0">Address:</span>
                     <span className="text-zinc-600 leading-tight">{personalInfo.address}</span>
                  </div>
                )}
                {personalInfo.summary && (
                  <div className="mt-6">
                     <p className="text-[9pt] leading-normal text-slate-600 whitespace-pre-line break-words">
                        {personalInfo.summary}
                     </p>
                  </div>
                )}
             </div>
          </section>
        );

      case "education":
        return education?.length > 0 && (
          <Section key="education" title="Education and Training">
            <div className="space-y-6">
               {education.map((edu, i) => (
                 <div key={i} className="break-inside-avoid">
                    <div className="text-[7.5pt] text-slate-400 font-bold mb-0.5">{edu.startDate} – {edu.endDate} {edu.location}</div>
                    <div className="text-[10pt] uppercase mb-1">
                       <span className="font-bold text-slate-800">{edu.degree}</span> 
                       <span className="text-slate-500 font-normal ml-2">{edu.institution}</span>
                    </div>
                    <div className="w-full h-[0.5pt] bg-slate-200 mb-3"></div>
                    
                    <div className="text-[8.5pt] flex flex-wrap gap-x-6 gap-y-1">
                       {edu.website && <span><span className="font-bold text-slate-900">Website</span> <span className="text-blue-600 underline font-normal">{edu.website}</span></span>}
                       {edu.field && <span><span className="font-bold text-slate-900">Field of study</span> <span className="text-slate-600 font-normal">{edu.field}</span></span>}
                       {edu.grade && <span><span className="font-bold text-slate-900">Final grade</span> <span className="text-slate-600 font-normal">{edu.grade}</span></span>}
                    </div>
                    {edu.thesis && <div className="mt-1 text-[8.5pt]"><span className="font-bold text-slate-900">Thesis</span> <span className="text-slate-600 font-normal italic">{edu.thesis}</span></div>}
                 </div>
               ))}
            </div>
          </Section>
        );

      case "experience":
        return experience?.length > 0 && (
          <Section key="experience" title="Work Experience">
            <div className="space-y-4">
               {experience.map((exp, i) => (
                 <div key={i} className="relative pb-2 border-b border-zinc-100 last:border-0 last:pb-0 break-words">
                    <div className="font-bold text-zinc-800 text-[9.5pt] uppercase mb-0.5 break-words">
                       {exp.title} <span className="text-zinc-400 font-bold ml-1"> – {exp.startDate} – {exp.endDate} – {exp.location}</span>
                    </div>
                    {exp.address && <div className="text-[7.5pt] text-zinc-400 mb-1 break-words">Address: {exp.address}</div>}
                    <div className="text-zinc-500 text-[8.5pt] break-words">{exp.company}</div>
                    <div className="text-[9.5pt] leading-snug text-zinc-700 mt-1 break-words pl-[0.5in]">
                       {exp.description?.split('\n').filter(l => l.trim()).map((line, idx) => (
                         <div key={idx} className="mb-1">{line}</div>
                       ))}
                    </div>
                 </div>
               ))}
            </div>
          </Section>
        );

      case "projects":
        return projects?.length > 0 && (
          <Section key="projects" title="Projects">
             <div className="space-y-8">
                {projects.map((proj, i) => (
                   <div key={i} className="break-inside-avoid">
                      <h3 className="font-bold text-zinc-800 underline mb-2 text-[10pt] break-words">{proj.title}</h3>
                      <div className="w-full h-[0.5pt] bg-[#cccccc] mb-3"></div>
                      <div className="text-[9.5pt] text-zinc-700 space-y-2 pl-[0.5in] break-words">
                         {proj.description?.split('\n').filter(l => l.trim()).map((line, idx) => (
                           <div key={idx} className="flex gap-2">
                              <span className="text-zinc-500 font-bold shrink-0">{idx + 1}.</span>
                              <span className="flex-grow break-all">{line.replace(/^[0-9.]+\s*/, '')}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                 ))}
             </div>
          </Section>
        );

      case "skills":
        return skills?.length > 0 && (
          <Section key="skills" title="Skills">
             <div className="flex flex-wrap gap-x-2 gap-y-2 text-[9pt] text-zinc-700 leading-relaxed pr-8">
                {skills.filter(s => s.trim()).map((skill, i) => (
                   <div key={i} className="flex items-center gap-2">
                      <span className="font-bold text-zinc-800">{skill}</span> 
                      {i !== skills.filter(s => s.trim()).length - 1 && <span className="text-zinc-300 font-normal">|</span>}
                   </div>
                ))}
             </div>
          </Section>
        );

      case "certs":
        return certifications?.length > 0 && (
          <Section key="certs" title="Certifications">
             <div className="space-y-4">
                {certifications.map((cert, i) => (
                  <div key={i} className="break-inside-avoid mb-4 last:mb-0">
                     <div className="text-[7.5pt] text-[#666666] font-bold mb-0.5">{cert.date}</div>
                     <div className="font-bold text-[#333333] text-[10.5pt]">{cert.name}</div>
                     <div className="w-full h-[0.5pt] bg-[#cccccc] mt-2"></div>
                  </div>
                ))}
             </div>
          </Section>
        );

      case "languages":
        return (Object.keys(languages || {}).length > 0) && (
          <Section key="languages" title="Language Skills">
             <div className="space-y-4">
                {motherTongues?.length > 0 && (
                  <div className="text-[8.5pt] mb-3 flex items-center">
                     <span className="text-zinc-600">Mother tongue(s):</span> 
                     <span className="font-black text-zinc-800 uppercase ml-4 tracking-tighter">{motherTongues.join(" | ")}</span>
                  </div>
                )}
                
                <div className="text-[8.5pt] mb-1 text-zinc-500">Other language(s):</div>

                <div className="grid grid-cols-[1.2fr_2fr_2fr_1fr] gap-0 border-x border-zinc-200 border-t border-zinc-200 text-center font-bold text-[6.5pt] uppercase tracking-tighter divide-x divide-zinc-200 bg-zinc-50/30">
                   <div className="p-1 flex items-end justify-center"></div>
                   <div className="divide-y divide-zinc-200">
                      <div className="p-1 border-b border-zinc-200 text-zinc-900 tracking-widest uppercase font-black">Understanding</div>
                      <div className="grid grid-cols-2 divide-x divide-zinc-200">
                         <div className="p-1 font-normal opacity-60">Listening</div>
                         <div className="p-1 font-normal opacity-60">Reading</div>
                      </div>
                   </div>
                   <div className="divide-y divide-zinc-200">
                      <div className="p-1 border-b border-zinc-200 text-zinc-900 tracking-widest uppercase font-black">Speaking</div>
                      <div className="grid grid-cols-2 divide-x divide-zinc-200">
                         <div className="p-0.5 leading-tight font-normal opacity-60">Spoken<br/>production</div>
                         <div className="p-0.5 leading-tight font-normal opacity-60">Spoken<br/>interaction</div>
                      </div>
                   </div>
                   <div className="divide-y divide-zinc-200">
                      <div className="p-1 border-b border-zinc-200 text-zinc-900 tracking-widest uppercase text-[6pt] font-black">Writing</div>
                      <div className="p-1 flex items-end justify-center font-normal opacity-60">Writing</div>
                   </div>
                </div>
                
                {languages.map((lang, i) => (
                  <div key={i} className="grid grid-cols-[1.2fr_1fr_1fr_1fr_1fr_1fr] divide-x divide-zinc-200 border border-zinc-200 text-center text-[8.5pt] bg-zinc-50 font-black tracking-tighter uppercase">
                     <div className="p-1.5 uppercase text-left pl-3 text-zinc-800">{lang.name}</div>
                     <div className="p-1.5">{lang.listening || "C1"}</div>
                     <div className="p-1.5">{lang.reading || "C1"}</div>
                     <div className="p-1.5">{lang.spokenProduction || lang.speaking || "C1"}</div>
                     <div className="p-1.5">{lang.spokenInteraction || lang.speaking || "C1"}</div>
                     <div className="p-1.5 text-zinc-800">{lang.writing || "C1"}</div>
                  </div>
                ))}
             </div>
          </Section>
        );

      case "custom":
        return customSections?.map((section, i) => (
          <Section key={`custom-${i}`} title={section.title}>
             <div className="text-[9.5pt] text-zinc-800 space-y-2 pl-[0.5in] break-words">
                {section.content?.split('\n').filter(l => l.trim()).map((line, idx) => (
                  <div key={idx} className="flex gap-2 font-bold">
                     <span className="text-zinc-500 shrink-0">{idx + 1}.</span>
                     <span className="flex-grow break-all">{line.replace(/^[0-9.]+\s*/, '')}</span>
                  </div>
                ))}
             </div>
          </Section>
        ));

      case "recs":
        if (!recommendations?.length) return null;
        return (
          <Section key="recs" title="Recommendations">
             <div className="space-y-10">
                {recommendations.map((rec, i) => (
                  <div key={i} className="break-inside-avoid">
                     <div className="flex items-baseline gap-2 mb-1">
                        <span className="font-bold text-slate-800 text-[10pt]">{rec.name}</span>
                        <span className="text-slate-500 text-[9pt] font-normal leading-none">{rec.position}</span>
                     </div>
                     <div className="w-full h-[0.5pt] bg-slate-300 mb-4"></div>
                     <div className="text-[9.5pt] text-slate-700 space-y-2 mb-4 pl-[0.5in] leading-relaxed break-words overflow-hidden">
                        {rec.text?.split('\n').filter(l => l.trim()).map((line, idx) => (
                          <div key={idx} className="flex gap-2">
                             <span className="text-slate-500 font-bold shrink-0">{idx + 1}.</span>
                             <span className="flex-grow break-all">{line.replace(/^[0-9.]+\s*/, '')}</span>
                          </div>
                        ))}
                     </div>
                     <div className="flex items-center gap-6 text-[8.5pt] mb-12">
                        {rec.email && (
                          <div className="flex items-center gap-2">
                             <span className="font-bold text-slate-900">Email</span>
                             <span className="text-blue-600 underline font-normal">{rec.email}</span>
                          </div>
                        )}
                        {(rec.email && rec.phone) && <span className="text-slate-300">|</span>}
                        {rec.phone && (
                          <div className="flex items-center gap-2">
                             <span className="font-bold text-slate-900">Phone</span>
                             <span className="text-slate-600 font-normal tracking-tight">{rec.phone}</span>
                          </div>
                        )}
                     </div>
                  </div>
                ))}
             </div>
          </Section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-sans text-[9pt] leading-snug text-zinc-700 bg-white min-h-[297mm] w-[210mm] max-w-[210mm] mx-auto flex flex-col break-words p-[20mm] relative box-border">

      {/* Render sections in the specified order */}
      <div className="block">
        {order.map(sectionId => (
          <div key={sectionId} className="w-full">
            {renderSection(sectionId)}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-10 flex justify-end print:hidden">
         <span className="text-[7.5pt] text-slate-300 font-bold">1 / 1</span>
      </div>
    </div>
  );
}

