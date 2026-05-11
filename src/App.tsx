import React, { useState } from 'react';
import { 
  Shield, 
  Search, 
  BarChart3, 
  TrendingUp, 
  CheckCircle2, 
  X, 
  Lock,
  ArrowRight,
  Menu,
  Phone,
  MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface UserData {
  firstName: string;
  lastName: string;
  idNumber: string;
}

// --- Components ---

const Logo = () => (
  <div className="flex items-center gap-2 group cursor-pointer">
    <div className="relative">
      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform duration-300">
        <Shield className="text-emerald-500" size={24} fill="currentColor" fillOpacity={0.2} />
      </div>
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
    </div>
    <div className="flex flex-col -space-y-1">
      <span className="text-xl font-black tracking-tighter text-slate-900">THINK<span className="text-emerald-600">CREDIT</span></span>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-0.5">Solutions</span>
    </div>
  </div>
);

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 py-4">
      <Logo />
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors uppercase tracking-widest">About</a>
        <a href="#" className="text-sm font-bold text-slate-600 hover:text-emerald-600 transition-colors uppercase tracking-widest">Contact Us</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 active:scale-95">
          Get Started
        </button>
        <button className="md:hidden p-2 text-slate-600">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

// ID Validation Helper
const isValidSAID = (id: string) => {
  if (id.length !== 13 || !/^\d+$/.test(id)) return false;
  return true; 
};

const IdValidationBar = () => {
  const [id, setId] = useState('');
  const [error, setError] = useState('');

  const handleVerify = () => {
    if (!isValidSAID(id)) {
      setError('Please enter a valid 13-digit SA ID number');
      return;
    }
    setError('');
    const message = encodeURIComponent(`Hi ThinkCredit Solutions, I would like to do a free ITC check to understand why I was declined for financial products. Please send me the consent form to sign. My ID number is ${id}.`);
    window.open(`https://wa.me/27760109506?text=${message}`, '_blank'); 
  };

  return (
    <div className="w-full max-w-2xl space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-3xl shadow-2xl border border-slate-100 ring-1 ring-slate-900/5">
        <div className="flex-1 px-4 py-3 flex items-center gap-3">
          <Shield className="text-emerald-600 shrink-0" size={24} />
          <input 
            type="text" 
            maxLength={13}
            value={id}
            onChange={(e) => setId(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter 13-digit ID Number"
            className="w-full bg-transparent border-none outline-none text-lg font-bold tracking-widest placeholder:text-slate-300 placeholder:tracking-normal placeholder:font-medium"
          />
        </div>
        <button 
          onClick={handleVerify}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black text-lg transition-all active:scale-95 shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
        >
          Free ITC Check
          <ArrowRight size={20} />
        </button>
      </div>
      {error && <p className="text-red-500 font-bold text-sm ml-6 flex items-center gap-2"><X size={14} /> {error}</p>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 ml-6 text-slate-500 text-[10px] font-black uppercase tracking-widest">
        <span className="flex items-center gap-2"><Lock size={12} className="text-emerald-500" /> Secure 256-bit checking</span>
        <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-emerald-500" /> No impact on your score</span>
        <span className="flex items-center gap-2"><Shield size={12} className="text-emerald-500" /> POPIA Compliant</span>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center px-6 overflow-hidden pt-20">
      {/* Background Blurs */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50/20"></div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-100/20 rounded-full blur-[120px] -mr-96 -mt-96"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-100/20 rounded-full blur-[100px] -ml-64 -mb-64"></div>
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-700 rounded-full font-black text-[10px] uppercase tracking-[0.2em] border border-emerald-500/20">
            <TrendingUp size={14} /> National Credit Act Compliant
          </div>
          
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight">
              Check your credit score now and <span className="text-emerald-600 relative inline-block">take control<div className="absolute bottom-2 left-0 w-full h-3 bg-emerald-100/50 -z-10"></div></span> of your finances.
            </h1>
            <p className="text-2xl font-black text-slate-800 flex items-center gap-4">
              <span className="w-16 h-1 bg-emerald-600 rounded-full"></span>
              It's instant and totally <span className="text-emerald-600 px-3 py-1 bg-emerald-50 rounded-lg border border-emerald-100">FREE!</span>
            </p>
          </div>

          <p className="text-xl text-slate-500 max-w-lg leading-relaxed font-medium">
            Register for a <strong>Free ITC Check</strong>. We'll tell you exactly why you were declined, assess your credit profile, and let you know how you can work on your profile to get the credit you need.
          </p>
          
          <IdValidationBar />

          <div className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm flex flex-col sm:flex-row gap-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
            <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg relative z-10">
              <MessageCircle size={28} />
            </div>
            <div className="relative z-10">
              <h4 className="text-lg font-black text-slate-900 mb-2">WhatsApp Redirect</h4>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">
                After entering your ID, we will send you a <strong>WhatsApp message</strong> with a consent form to sign. Once signed, we'll perform your free check instantly.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Credit Score Block */}
          <div className="bg-slate-900 p-12 rounded-[48px] shadow-2xl border-t border-white/10 ring-1 ring-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full -mr-40 -mt-40 blur-3xl opacity-50"></div>
             
             <div className="space-y-10 relative z-10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">newcreditscore</p>
                    <h3 className="text-white text-4xl font-black">Your Profile</h3>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Last Updated 11.05.2026</p>
                  </div>
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                    <BarChart3 className="text-emerald-500" size={24} />
                  </div>
                </div>

                <div className="flex items-center justify-center py-6">
                  <div className="relative w-56 h-56 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="18" fill="transparent" className="text-slate-800" />
                      <circle 
                        cx="112" 
                        cy="112" 
                        r="100" 
                        stroke="currentColor" 
                        strokeWidth="18" 
                        fill="transparent" 
                        strokeDasharray="628.32" 
                        strokeDashoffset="219.91" 
                        className="text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]" 
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="text-white text-7xl font-black block leading-none tracking-tighter">642</span>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <TrendingUp size={14} className="text-emerald-500" />
                        <span className="text-emerald-400 text-xs font-black uppercase tracking-[0.2em]">Good</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-white font-black text-xl tracking-tight">Our Solutions For You:</p>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { text: 'Assess your credit profile', icon: <Search size={20}/> },
                      { text: 'Discover why you were declined', icon: <X size={20} className="text-red-400" /> },
                      { text: 'Improve your profile for credit', icon: <TrendingUp size={20}/> },
                      { text: 'Expert debt & credit solutions', icon: <Shield size={20}/> }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all hover:translate-x-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <span className="text-slate-100 font-bold text-base">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
             </div>
          </div>

          {/* Floating Accents */}
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[32px] shadow-2xl border border-slate-100 max-w-[200px] z-20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-black text-slate-900">Success</span>
            </div>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed">Your credit profile assessment is ready for review.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 py-24 px-6 relative overflow-hidden">
    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] -mr-96 -mb-96"></div>
    <div className="max-w-7xl mx-auto space-y-20 relative z-10">
      <div className="flex flex-col lg:flex-row justify-between gap-16">
        <div className="max-w-sm space-y-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Shield className="text-slate-900" size={24} />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter text-white">THINK<span className="text-emerald-500">CREDIT</span></span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-0.5">Solutions</span>
            </div>
          </div>
          <p className="text-slate-400 text-lg leading-relaxed font-medium">
            South Africa's premier credit assessment platform. We turn declines into solutions.
          </p>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all cursor-pointer">
              <Phone size={20} />
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all cursor-pointer">
              <MessageCircle size={20} />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-12 lg:gap-24">
          <div className="space-y-6">
            <h4 className="font-black text-white uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-slate-400 font-bold text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase tracking-widest">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors uppercase tracking-widest">Contact Us</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-black text-white uppercase tracking-widest text-xs">Support</h4>
            <p className="text-slate-400 text-sm font-bold leading-loose uppercase tracking-widest">
              hello@thinkcredit.co.za<br />
              +27 76 010 9506
            </p>
          </div>
        </div>
      </div>
      
      <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] text-slate-500 font-black uppercase tracking-[0.25em]">
        <p>© 2026 ThinkCredit Solutions (Pty) Ltd. Secure Financial Systems.</p>
        <div className="flex flex-wrap justify-center gap-8">
          <span className="flex items-center gap-2"><Shield size={12} /> FSP: 12345</span>
          <span className="flex items-center gap-2"><Lock size={12} /> NCRCP: 67890</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-600 selection:text-white antialiased overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
