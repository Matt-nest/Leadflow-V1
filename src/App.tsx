import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  ChevronDown, 
  ArrowRight, 
  MessageSquare, 
  PhoneCall, 
  Star, 
  Zap, 
  ShieldCheck, 
  TrendingUp,
  Globe,
  Smartphone,
  Mail,
  CheckCircle2,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass border-b border-slate-200/50' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-extrabold text-xl tracking-tighter text-slate-900">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          Leadflow
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-blue-600 transition-colors">Services</a>
          <a href="#wedge" className="hover:text-blue-600 transition-colors">The Difference</a>
          <a href="#testimonials" className="hover:text-blue-600 transition-colors">Success Stories</a>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-200 active:scale-95">
          Book Strategy Call
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const y = useTransform(smoothProgress, [0, 1], [0, 200]);
  const opacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);

  // Parallax background elements
  const bgY1 = useTransform(smoothProgress, [0, 1], [0, -350]);
  const bgY2 = useTransform(smoothProgress, [0, 1], [0, -180]);
  const bgY3 = useTransform(smoothProgress, [0, 1], [0, -450]);
  const bgRotate = useTransform(smoothProgress, [0, 1], [0, 120]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1, 1.15]);
  
  // Technical elements parallax
  const techY1 = useTransform(smoothProgress, [0, 1], [0, -500]);
  const techY2 = useTransform(smoothProgress, [0, 1], [0, -350]);
  const techY3 = useTransform(smoothProgress, [0, 1], [0, -650]);
  const techY4 = useTransform(smoothProgress, [0, 1], [0, -200]);

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center bg-slate-50/30">
      {/* Parallax Background Elements - Enhanced Visibility & Layering */}
      <motion.div 
        style={{ y: bgY1, rotate: bgRotate, scale: bgScale }}
        className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-200/20 rounded-full blur-[120px] -z-10" 
      />
      <motion.div 
        style={{ y: bgY2, rotate: -bgRotate, scale: bgScale }}
        className="absolute bottom-[-15%] left-[-10%] w-[900px] h-[900px] bg-indigo-100/30 rounded-full blur-[120px] -z-10" 
      />
      <motion.div 
        style={{ y: bgY3, rotate: useTransform(bgRotate, v => v * 0.5) }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-100/10 rounded-full blur-[100px] -z-10" 
      />
      
      {/* Technical "Data Nodes" Parallax */}
      <motion.div 
        style={{ y: techY1 }}
        className="absolute top-1/4 left-10 w-48 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent -z-10 rotate-45"
      />
      <motion.div 
        style={{ y: techY2 }}
        className="absolute top-1/3 right-20 w-64 h-px bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent -z-10 -rotate-12"
      />
      <motion.div 
        style={{ y: techY3 }}
        className="absolute bottom-1/4 left-1/3 w-32 h-px bg-gradient-to-r from-transparent via-blue-600/20 to-transparent -z-10 rotate-[110deg]"
      />

      {/* Floating Nodes with Subtle Animations */}
      <motion.div 
        style={{ y: techY2 }}
        animate={{ 
          y: [0, -20, 0],
          x: [0, 15, 0],
          rotate: [0, 45, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-3 h-3 border border-blue-400/40 rounded-sm -z-10"
      />
      <motion.div 
        style={{ y: techY1 }}
        animate={{ 
          y: [0, 25, 0],
          x: [0, -10, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/2 right-1/4 w-4 h-4 border border-indigo-400/30 rounded-full -z-10"
      />
      <motion.div 
        style={{ y: techY3 }}
        animate={{ 
          opacity: [0.2, 0.5, 0.2],
          scale: [0.8, 1.1, 0.8]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-blue-500/30 rounded-full -z-10"
      />
      <motion.div 
        style={{ y: techY4 }}
        animate={{ 
          y: [0, -30, 0],
          x: [0, 20, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-2/3 left-10 w-2 h-2 border border-blue-300/20 rounded-full -z-10"
      />

      {/* Grid Pattern with Enhanced Visibility */}
      <motion.div 
        style={{ y: useTransform(smoothProgress, [0, 1], [0, -150]) }}
        className="absolute inset-0 -z-20 opacity-[0.08]"
      >
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
      </motion.div>

      {/* Scanning "Data Beam" - More Pronounced */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <motion.div 
          style={{ top: useTransform(smoothProgress, [0, 1], ["-10%", "110%"]) }}
          className="absolute left-0 w-full h-48 flex flex-col items-center"
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent via-blue-400/10 to-transparent" />
          <motion.div 
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-full h-px bg-blue-500/40 shadow-[0_0_15px_rgba(37,99,235,0.5)]" 
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
            </span>
            Done-for-you growth infrastructure
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-8">
            We build better websites and the <span className="text-blue-600">automated systems</span> behind them.
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-lg">
            Local service businesses capture more leads, respond faster, and book more jobs with our infrastructure. Plumbers, roofers, and HVAC pros trust Leadflow to dominate.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group">
              Book a Strategy Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold transition-all">
              See the difference
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y, opacity }}
          className="relative hidden lg:block"
        >
          {/* Cosmos-style floating visual */}
          <div className="relative w-full aspect-square">
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-4/5 glass rounded-3xl p-6 shadow-2xl z-10"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                </div>
                <div className="flex-1 h-6 bg-slate-50 rounded-md border border-slate-100 flex items-center px-3 text-[10px] text-slate-400 font-mono">
                  leadflow.app/plumber-site
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-8 w-2/3 bg-slate-100 rounded-lg" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-24 bg-slate-50 rounded-xl border border-slate-100" />
                  <div className="h-24 bg-slate-50 rounded-xl border border-slate-100" />
                  <div className="h-24 bg-slate-50 rounded-xl border border-slate-100" />
                </div>
                <div className="h-32 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-center">
                   <TrendingUp className="w-12 h-12 text-blue-200" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-10 left-0 w-3/5 glass rounded-2xl p-6 shadow-xl z-20"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">New Lead</div>
                  <div className="text-sm font-bold text-slate-900">Missed Call Recovered</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="bg-slate-50 p-3 rounded-xl text-xs text-slate-600 border border-slate-100">
                  "I have a pipe leaking under my sink right now."
                </div>
                <div className="bg-blue-600 p-3 rounded-xl text-xs text-white ml-6 font-medium">
                  "Hey! Sorry we missed you. We have a tech available in 1 hour..."
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Wedge = () => {
  return (
    <section id="wedge" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight"
          >
            Software makes you do the work. <br />
            <span className="text-blue-600">We do it for you.</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="space-y-6 text-lg text-slate-600"
          >
            <p>
              Platforms like Podium sell you software and make you log in and figure it out yourself. Leadflow is different.
            </p>
            <p className="font-semibold text-slate-900">
              We are the experts who set it up, run it, and guarantee it works.
            </p>
            <p>
              You get the exact same powerful automated outcomes—instant text-backs, AI chat, automatic review gathering—with zero setup headaches.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const AnimatedFormVisual = () => {
  const [step, setStep] = useState(0);
  const name = "John Doe";
  const [displayedName, setDisplayedName] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(s => (s + 1) % 8);
    }, 3200); // Slower, more deliberate pace
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (step === 0) {
      setDisplayedName("");
      let i = 0;
      const typeTimer = setInterval(() => {
        if (i < name.length) {
          setDisplayedName(name.slice(0, i + 1));
          i++;
        } else {
          clearInterval(typeTimer);
        }
      }, 80);
      return () => clearInterval(typeTimer);
    }
  }, [step]);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="w-full max-w-md glass rounded-2xl overflow-hidden shadow-2xl relative cursor-none"
      >
        {/* Mouse Cursor Simulation */}
        <motion.div 
          className="absolute z-50 pointer-events-none"
          initial={{ x: 300, y: 300 }}
          animate={
            step === 0 ? { x: 380, y: 350 } : // Idle while typing
            step === 1 ? { x: 320, y: 145 } : // Move to dropdown
            step === 2 ? { x: 320, y: 145, scale: 0.8 } : // Click dropdown
            step === 3 ? { x: 320, y: 210 } : // Move to "Roof Repair" item
            step === 4 ? { x: 320, y: 210, scale: 0.8 } : // Click item
            step === 5 ? { x: 200, y: 280 } : // Move to button
            step === 6 ? { x: 200, y: 280, scale: 0.8 } : // Click button
            { x: 380, y: 350 } // Idle success
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 2L17 14L11 14L8 19L5 2Z" fill="black" stroke="white" strokeWidth="2"/>
          </svg>
        </motion.div>

        <div className="bg-slate-50 p-3 border-b border-slate-200 flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-400" />
            <div className="w-2 h-2 rounded-full bg-yellow-400" />
            <div className="w-2 h-2 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 h-4 bg-white rounded border border-slate-200 flex items-center px-2 text-[8px] text-slate-400 font-mono">
            leadflow.app/contact
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</div>
            <div className="h-10 bg-slate-50 rounded-lg border border-slate-200 flex items-center px-3 text-sm text-slate-900">
              {displayedName}
              {step === 0 && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 h-4 bg-blue-600 ml-0.5" />}
            </div>
          </div>

          <div className="space-y-1.5 relative">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Service Needed</div>
            <div className={`h-10 rounded-lg border transition-all duration-300 flex items-center justify-between px-3 text-sm ${step >= 4 ? 'border-blue-600 bg-blue-50/30 text-slate-900' : 'border-slate-200 bg-slate-50 text-slate-400'}`}>
              {step >= 4 ? "Roof Repair" : "Select a service..."}
              <ChevronDown className={`w-4 h-4 transition-transform ${step >= 2 && step < 4 ? 'rotate-180' : ''}`} />
            </div>

            {/* Dropdown Menu Simulation */}
            <AnimatePresence>
              {(step === 2 || step === 3) && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-10 overflow-hidden"
                >
                  <div className="p-2 text-[10px] font-medium text-slate-400 bg-slate-50 border-b border-slate-100">Available Services</div>
                  <div className="p-2 text-xs text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">HVAC Maintenance</div>
                  <div className={`p-2 text-xs transition-colors ${step === 3 ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-600'}`}>Roof Repair</div>
                  <div className="p-2 text-xs text-slate-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">Plumbing Emergency</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button 
            animate={
              step === 5 ? { scale: [1, 1.03, 1], boxShadow: ["0 4px 6px -1px rgb(37 99 235 / 0.1)", "0 10px 15px -3px rgb(37 99 235 / 0.3)", "0 4px 6px -1px rgb(37 99 235 / 0.1)"] } :
              step === 6 ? { scale: 0.95 } : 
              { scale: 1 }
            }
            transition={step === 5 ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
            className={`w-full h-12 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-500 shadow-lg ${step >= 7 ? 'bg-emerald-500 shadow-emerald-200' : 'bg-blue-600 shadow-blue-200'} text-white`}
          >
            {step >= 7 ? (
              <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Confirmed
              </motion.div>
            ) : "Request Estimate"}
          </motion.button>
        </div>

        <AnimatePresence>
          {step === 7 && (
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
              transition={{ type: "spring", damping: 15, stiffness: 200 }}
              className="absolute bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold flex items-center gap-2 shadow-2xl border border-slate-800"
            >
              <div className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-2.5 h-2.5" />
              </div>
              ✓ New Lead Received
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const services = [
  {
    title: "Capture every lead.",
    description: "Website Design & Build: A clean, fast-loading, mobile-first digital storefront built with one purpose: driving calls and form fills.",
    icon: <Globe className="w-5 h-5" />,
    visual: <AnimatedFormVisual />
  },
  {
    title: "Convert more leads.",
    description: "Missed-Call Text Back: Never lose a job to a competitor because you were under a sink. Every missed call receives an instant text response.",
    icon: <PhoneCall className="w-5 h-5" />,
    visual: (
      <div className="w-full h-full flex items-center justify-center p-8">
        <motion.div 
          animate={{ y: [0, 10, 0], rotate: [0, 1, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full max-w-xs glass rounded-[2.5rem] p-4 shadow-2xl border-4 border-slate-900"
        >
          <div className="h-6 w-24 bg-slate-900 rounded-full mx-auto mb-8" />
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-100 p-3 rounded-2xl rounded-bl-none text-xs text-slate-800"
            >
              Missed call from (555) 123-4567
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
              className="bg-blue-600 p-3 rounded-2xl rounded-br-none text-xs text-white ml-8 shadow-lg"
            >
              "Hey! Sorry we missed you. This is Mike's Plumbing. How can we help?"
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4 }}
              className="bg-slate-100 p-3 rounded-2xl rounded-bl-none text-xs text-slate-800"
            >
              "Hi, I have a leak! Can you come today?"
            </motion.div>
          </div>
        </motion.div>
      </div>
    )
  },
  {
    title: "Drive 24/7 engagement.",
    description: "AI Chat Widget: Don't let 11 PM website visitors bounce. Provide instant answers and collect contact info while you sleep.",
    icon: <MessageSquare className="w-5 h-5" />,
    visual: (
      <div className="w-full h-full flex items-center justify-center p-8">
        <motion.div 
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="w-full max-w-sm glass rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="bg-blue-600 p-4 text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center relative">
              <Zap className="w-5 h-5" />
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-white rounded-full"
              />
            </div>
            <div>
              <div className="text-sm font-bold">Leadflow Assistant</div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <div className="text-[10px] opacity-80">Online 24/7</div>
              </div>
            </div>
          </div>
          <div className="p-6 h-64 bg-slate-50 flex flex-col gap-4 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-3 rounded-2xl rounded-bl-none text-xs shadow-sm border border-slate-100 max-w-[80%]"
            >
              Do you do emergency repairs on weekends?
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, type: "spring" }}
              className="bg-blue-600 p-3 rounded-2xl rounded-br-none text-xs text-white self-end max-w-[80%] shadow-md"
            >
              Yes we do! We have techs available 24/7. What's your phone number?
            </motion.div>
          </div>
          <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between text-slate-400 text-xs">
            Type a message...
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    )
  },
  {
    title: "Get found. Get chosen.",
    description: "SEO & Review Automation: Consistent listings plus an automated text asking for a Google review the second a job finishes.",
    icon: <Star className="w-5 h-5" />,
    visual: (
      <div className="w-full h-full flex items-center justify-center p-8">
        <motion.div 
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-full max-w-md glass rounded-2xl p-6 shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600"
            >
              <Star className="w-6 h-6 fill-amber-600" />
            </motion.div>
            <div>
              <div className="text-lg font-bold text-slate-900">5.0 Rating</div>
              <div className="text-xs text-slate-500">Based on 142 reviews</div>
            </div>
          </div>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.4 }}
                className="p-4 bg-slate-50 rounded-xl border border-slate-100"
              >
                <div className="flex gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(s => (
                    <motion.div
                      key={s}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, delay: s * 0.1 }}
                    >
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    </motion.div>
                  ))}
                </div>
                <div className="text-[10px] text-slate-600 leading-relaxed">
                  "They answered instantly and got me scheduled quickly. Fast, professional, and efficient. Highly recommend!"
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  }
];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const duration = 6000; // 6 seconds per tab

  useEffect(() => {
    setProgress(0);
    const interval = 100;
    const step = 100 / (duration / interval);
    
    const timer = setInterval(() => {
      setProgress(prev => {
        const next = prev + step;
        if (next >= 100) {
          setActiveIndex(current => (current + 1) % services.length);
          return 100;
        }
        return next;
      });
    }, interval);
    
    return () => clearInterval(timer);
  }, [activeIndex, duration]);

  return (
    <section id="services" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="text-blue-600 font-bold text-xs uppercase tracking-[0.2em] mb-4">Core Infrastructure</div>
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">What Leadflow brings to your business.</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Built to talk to more leads, set more appointments, and follow up around the clock with zero oversight.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] bg-white rounded-[2.5rem] shadow-inner border border-slate-200 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -10 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                {services[activeIndex].visual}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            {services.map((service, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setProgress(0);
                }}
                className={`w-full text-left p-6 rounded-3xl transition-all duration-300 relative overflow-hidden group ${activeIndex === index ? 'bg-white shadow-xl shadow-slate-200/50' : 'hover:bg-slate-100'}`}
              >
                {activeIndex === index && (
                  <motion.div 
                    className="absolute top-0 left-0 h-1 bg-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: "linear" }}
                  />
                )}
                <div className="flex items-start gap-6">
                  <motion.div 
                    whileHover={{ 
                      scale: 1.2, 
                      rotateY: 35, 
                      rotateX: -25,
                      z: 50
                    }}
                    animate={{ 
                      y: activeIndex === index ? [0, -12, 0] : 0,
                      rotateY: activeIndex === index ? [0, 5, -5, 0] : 0,
                      rotateX: activeIndex === index ? [0, -5, 5, 0] : 0
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: activeIndex === index ? Infinity : 0,
                      ease: "easeInOut"
                    }}
                    className="w-16 h-16 relative transition-all duration-700"
                    style={{
                      perspective: "1200px",
                      transformStyle: "preserve-3d"
                    }}
                  >
                    {/* 3D Extrusion Layers (Depth) */}
                    {[...Array(4)].map((_, i) => (
                      <div 
                        key={i}
                        className="absolute inset-0 bg-white/5 backdrop-blur-sm border border-white/10"
                        style={{
                          transform: `translateZ(${-i * 4}px)`,
                          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                          opacity: 1 - (i * 0.2)
                        }}
                      />
                    ))}

                    {/* Main Glass Face */}
                    <div 
                      className="absolute inset-0 bg-white/15 backdrop-blur-2xl border border-white/40 shadow-2xl flex items-center justify-center"
                      style={{
                        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                        transform: "translateZ(10px)"
                      }}
                    >
                      {/* Icon with 3D Pop */}
                      <motion.div 
                        animate={activeIndex === index ? { 
                          z: [0, 15, 0],
                          filter: ["brightness(1)", "brightness(2)", "brightness(1)"]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                        className={`relative z-10 transition-colors duration-500 ${activeIndex === index ? 'text-blue-600' : 'text-slate-400'}`}
                        style={{ transformStyle: "preserve-3d" }}
                      >
                        {service.icon}
                      </motion.div>
                    </div>

                    {/* Dynamic Glow Base - Removed color glow */}
                  </motion.div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-bold mb-2 transition-colors ${activeIndex === index ? 'text-slate-900' : 'text-slate-500'}`}>
                      {service.title}
                    </h3>
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="text-slate-600 leading-relaxed text-sm"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${activeIndex === index ? 'rotate-180 text-blue-600' : 'text-slate-300'}`} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ValueProps = () => {
  const props = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-600" />,
      title: "Stop Leaking Jobs",
      description: "Most small businesses lose 30–40% of leads just from slow response times or broken websites. We plug those holes instantly."
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-600" />,
      title: "Set It & Forget It",
      description: "We build everything and wire it into your existing phone number and business processes. It runs quietly in the background."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-indigo-600" />,
      title: "Compound Your Trust",
      description: "A business that's been with us 6 months has 40+ more reviews than when they started. That transforms how customers perceive you."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {props.map((prop, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
              className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform duration-500">
                {prop.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mb-4">{prop.title}</h3>
              <p className="text-slate-600 leading-relaxed">{prop.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-24 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="container mx-auto p-12 lg:p-24 rounded-[3rem] bg-blue-600 text-white text-center relative overflow-hidden shadow-2xl shadow-blue-200"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
            Take control of how you look and respond online.
          </h2>
          <p className="text-xl text-blue-50 mb-12 opacity-90">
            We build the systems so you can focus on the jobs.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-5 rounded-full font-bold text-lg transition-all shadow-xl active:scale-95">
            Build My Growth Infrastructure
          </button>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-100">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-extrabold text-xl tracking-tighter text-slate-900">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          Leadflow
        </div>
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Leadflow. Done-for-you growth systems.
        </p>
        <div className="flex gap-6 text-slate-400 text-sm font-medium">
          <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Wedge />
      <Services />
      <ValueProps />
      <CTA />
      <Footer />
    </div>
  );
}
