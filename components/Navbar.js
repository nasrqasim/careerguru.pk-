"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import { Briefcase, LogOut, LayoutDashboard, Menu, X, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Jobs", href: "/jobs" },
    { name: "Mentors", href: "/mentors" },
    { name: "Career Paths", href: "/careers" },
    { name: "CV Builder", href: "/resumes" },
    { name: "Courses", href: "/courses" },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        isScrolled 
          ? "bg-white shadow-md py-2" 
          : "bg-white/95 backdrop-blur-sm py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO AREA */}
        <Link href="/" className="inline-flex items-center gap-3 group no-underline transition-transform active:scale-95">
          <img 
            src="/logo.png" 
            alt="CareerGuru.pk Logo" 
            className="h-28 w-auto object-contain"
          />
        </Link>

        {/* NAVIGATION LINKS */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[15px] font-bold transition-all hover:text-blue-700 ${
                  isActive ? "text-blue-700" : "text-slate-600"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* AUTH ACTIONS */}
        <div className="hidden lg:flex gap-6 items-center">
          {user ? (
            <div className="flex items-center gap-4">
               <Link href="/dashboard" className="flex items-center gap-2 bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-800 transition-all shadow-md active:scale-95">
                  <LayoutDashboard size={16} /> Portal
               </Link>
               <button 
                  onClick={logout} 
                  className="p-2.5 rounded-lg bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-all"
               >
                 <LogOut size={18} />
               </button>
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="font-bold text-sm text-slate-700 hover:text-blue-700 transition-colors">Login</Link>
              <Link href="/auth/register" className="bg-blue-700 text-white py-2.5 px-6 rounded-lg font-bold text-sm shadow-lg hover:bg-blue-800 hover:-translate-y-0.5 transition-all active:scale-95">
                 Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-900" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
           {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-2xl transition-all duration-300 ${mobileMenuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"}`}>
         <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
               <Link 
                 key={link.name} 
                 href={link.href} 
                 className="text-lg font-bold text-slate-800 hover:text-blue-700 py-3 border-b border-slate-50"
                 onClick={() => setMobileMenuOpen(false)}
               >
                  {link.name}
               </Link>
            ))}
            <div className="flex flex-col gap-3 mt-4">
               {user ? (
                 <Link href="/dashboard" className="bg-blue-700 text-white py-4 rounded-xl font-bold text-center" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
               ) : (
                 <>
                   <Link href="/auth/login" className="bg-slate-50 text-slate-900 py-4 rounded-xl font-bold text-center" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                   <Link href="/auth/register" className="bg-blue-700 text-white py-4 rounded-xl font-bold text-center shadow-lg" onClick={() => setMobileMenuOpen(false)}>Register</Link>
                 </>
               )}
            </div>
         </div>
      </div>
    </nav>
  );
}
