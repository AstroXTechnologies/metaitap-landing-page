"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, 
  ArrowRight, 
  Menu, 
  X, 
  DollarSign, 
  Zap,
  Globe,
  Lock,
  Star
} from "lucide-react";
import NetworkAnimation from "@/components/NetworkAnimation";

// --- REUSABLE COMPONENTS ---

const BentoCard = ({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay }}
    className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group overflow-hidden relative ${className}`}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-16 px-4">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight"
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
    >
      {subtitle}
    </motion.p>
  </div>
);

// --- MAIN PAGE ---

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Fake live ticker data (Updated to Naira)
  const payouts = [
    { user: "Alex M.", amt: "₦45,000" },
    { user: "Sarah K.", amt: "₦12,500" },
    { user: "Davido P.", amt: "₦89,000" },
    { user: "Emeka J.", amt: "₦210,000" },
    { user: "Linda W.", amt: "₦34,000" },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-[#00C853] selection:text-[#020617] overflow-x-hidden text-slate-200">
      
      {/* 1. LAYERS: Noise, Grid, 3D */}
      <div className="bg-noise" />
      <div className="fixed inset-0 bg-grid-pattern pointer-events-none -z-20" />
      <NetworkAnimation />

      {/* 2. ATMOSPHERE: Glowing Orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-[#0D47A1] rounded-full blur-[150px] opacity-15 pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#00C853] rounded-full blur-[150px] opacity-10 pointer-events-none" />

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="bg-[#020617]/80 backdrop-blur-md border-b border-white/5">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0D47A1] to-[#1976D2] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-900/20">M</div>
              <span className="text-xl font-bold tracking-tight text-white">MetaiTap</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
              <Link href="#features" className="hover:text-white transition-colors">Features</Link>
              <Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link>
              <Link href="#logic" className="hover:text-white transition-colors">The Tree</Link>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link href="/auth/login" className="text-white hover:text-[#00C853] font-medium text-sm transition-colors">
                Login
              </Link>
              <Link href="/auth/signup" className="group relative px-6 py-2.5 rounded-full bg-white text-[#020617] font-bold text-sm overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-[#020617] p-8 flex flex-col justify-center gap-8 md:hidden"
          >
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-8 right-8 text-white"><X size={32}/></button>
            <Link href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-bold text-white">Features</Link>
            <Link href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-bold text-white">How It Works</Link>
            <Link href="#logic" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-bold text-white">The Tree</Link>
            <div className="h-px bg-white/10 w-full my-4" />
            <Link href="/auth/login" className="text-xl text-gray-400">Login Account</Link>
            <Link href="/auth/signup" className="bg-[#00C853] text-[#020617] text-center py-4 rounded-xl font-bold text-xl">Create Account</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Hero Text */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-none mb-6">
                Earn.<br/>
                Refer.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C853] to-[#69F0AE]">Cycle.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                The ultimate task-based earning protocol. Complete daily digital tasks and build your binary network with a unique <span className="text-white font-semibold">10-person rollover cap</span>.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/auth/signup" className="flex items-center justify-center gap-3 bg-[#00C853] text-[#020617] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#00E676] transition-all hover:scale-105 shadow-[0_0_30px_rgba(0,200,83,0.3)]">
                  Start Earning <ArrowRight size={20} />
                </Link>
                <Link href="#how-it-works" className="flex items-center justify-center px-8 py-4 rounded-full font-bold text-white border border-white/10 hover:bg-white/5 transition-colors">
                  How it Works
                </Link>
              </div>

              {/* Ticker */}
              <div className="mt-12 flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"/> Recent Payouts:</span>
                <div className="flex overflow-hidden relative w-64 mask-image-gradient">
                  <motion.div 
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
                    className="flex gap-6 whitespace-nowrap"
                  >
                    {[...payouts, ...payouts].map((p, i) => (
                      <span key={i} className="text-gray-300 font-mono">
                        {p.user} <span className="text-[#00C853]">{p.amt}</span>
                      </span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Hero Visual (Abstract Glass Cards) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block h-150"
            >
              {/* Card 1: Main Dashboard */}
              <div className="absolute top-10 left-10 w-100 bg-[#0f172a]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm font-bold text-gray-400">Total Earnings</div>
                  <div className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">+12% this week</div>
                </div>
                {/* Changed to Naira */}
                <div className="text-4xl font-bold text-white mb-8">₦124,500.00</div>
                <div className="space-y-3">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden"><div className="w-[70%] h-full bg-[#0D47A1]"/></div>
                  <div className="flex justify-between text-xs text-gray-500"><span>Task Progress</span><span>70%</span></div>
                </div>
              </div>

              {/* Card 2: Binary Notification */}
              <div className="absolute bottom-20 right-10 w-75 bg-[#0f172a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-xl z-30 transform rotate-3 animate-pulse-slow">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#00C853] flex items-center justify-center text-[#020617]"><Users size={20}/></div>
                  <div>
                    <div className="text-white font-bold text-sm">New Downline</div>
                    <div className="text-gray-400 text-xs">Spillover received</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- FEATURES BENTO GRID --- */}
      <section id="features" className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle 
            title="Built for High Velocity" 
            subtitle="A platform engineered to maximize community growth and individual task earnings."
          />

          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-6 gap-6 auto-rows-[minmax(180px,auto)]">
            
            {/* Feature 1: Large */}
            <BentoCard className="md:col-span-4 bg-gradient-to-br from-[#0D47A1]/20 to-transparent">
              <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                <div>
                  <div className="w-12 h-12 bg-[#0D47A1] rounded-2xl flex items-center justify-center text-white mb-4"><Zap /></div>
                  <h3 className="text-2xl font-bold text-white mb-2">Instant Task Verification</h3>
                  <p className="text-gray-400 max-w-sm">Our automated system checks your digital tasks (likes, shares, views) and credits your wallet instantly. No waiting days for approval.</p>
                </div>
                <div className="bg-black/30 p-4 rounded-xl border border-white/10 w-full md:w-64">
                   <div className="flex justify-between text-sm mb-2"><span className="text-gray-400">Status</span><span className="text-green-400">Verified</span></div>
                   {/* Changed to Naira */}
                   <div className="flex justify-between text-sm"><span className="text-gray-400">Reward</span><span className="text-white">₦500.00</span></div>
                </div>
              </div>
            </BentoCard>

            {/* Feature 2: Tall Vertical */}
            <BentoCard className="md:col-span-2 md:row-span-2 bg-[#00C853]/5 relative">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#00C853] blur-[80px] opacity-20"/>
              <div className="h-full flex flex-col">
                <div className="w-12 h-12 bg-[#00C853] rounded-2xl flex items-center justify-center text-[#020617] mb-4"><DollarSign /></div>
                <h3 className="text-2xl font-bold text-white mb-2">Monthly Payouts</h3>
                <p className="text-gray-400 mb-8 grow">Secure withdrawals processed manually by admins to ensure ecosystem integrity.</p>
                <button className="w-full py-3 rounded-xl border border-[#00C853]/30 text-[#00C853] hover:bg-[#00C853] hover:text-[#020617] transition-colors font-bold text-sm">View Schedule</button>
              </div>
            </BentoCard>

            {/* Feature 3: Small */}
            <BentoCard className="md:col-span-2">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white mb-4"><Globe size={20}/></div>
              <h3 className="text-xl font-bold text-white mb-2">Global Access</h3>
              <p className="text-sm text-gray-400">Available in 120+ countries. Fast local bank transfers available.</p>
            </BentoCard>

            {/* Feature 4: Small */}
            <BentoCard className="md:col-span-2">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white mb-4"><Lock size={20}/></div>
              <h3 className="text-xl font-bold text-white mb-2">Secure Core</h3>
              <p className="text-sm text-gray-400">Enterprise-grade encryption protecting your data and downline structure.</p>
            </BentoCard>

          </div>
        </div>
      </section>

      {/* --- TREE LOGIC SECTION (Visual Hook) --- */}
      <section id="logic" className="py-24 px-6 bg-white/5 border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                The Power of <span className="text-[#00C853]">10</span>.
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Unlike traditional pyramids that stall, MetaiTap uses a <span className="text-white">Finite Cycling Tree</span>. Each tree is capped at 10 members.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: "Binary Structure", desc: "You only need 2 direct legs." },
                  { title: "Spillover Effect", desc: "Extra recruits automatically fall to your downlines." },
                  { title: "Auto-Rollover", desc: "Tree full? You become the head of a new tree instantly." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1976D2]/20 flex items-center justify-center text-[#1976D2] font-bold shrink-0">{i+1}</div>
                    <div>
                      <h4 className="text-white font-bold text-lg">{item.title}</h4>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual Diagram */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative w-full max-w-100 aspect-square bg-gradient-to-b from-[#0D47A1]/10 to-transparent rounded-full border border-white/5 flex flex-col items-center justify-center p-8">
                
                {/* Lines */}
                <div className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[60%] h-[40%] border-t-2 border-l-2 border-r-2 border-white/10 rounded-t-3xl -z-10"></div>
                
                {/* Head */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  className="w-20 h-20 rounded-full bg-[#00C853] border-4 border-[#020617] flex items-center justify-center text-[#020617] font-bold text-xl shadow-[0_0_20px_rgba(0,200,83,0.5)] z-20"
                >
                  YOU
                </motion.div>

                {/* Level 1 */}
                <div className="flex gap-20 mt-12 w-full justify-center">
                  {[1, 2].map((i) => (
                     <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-14 h-14 rounded-full bg-[#1976D2] border-4 border-[#020617] flex items-center justify-center text-white font-bold"
                     >
                       {i}
                     </motion.div>
                  ))}
                </div>

                {/* Level 2 (Dots) */}
                <div className="flex gap-4 mt-6">
                   {[1,2,3,4].map(i => (
                     <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="w-8 h-8 rounded-full bg-slate-700 border-2 border-[#020617]"
                     />
                   ))}
                </div>

                <div className="absolute bottom-8 text-xs text-gray-500 uppercase tracking-widest font-mono">
                  1 Head + 9 Nodes = Cycle
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS (Social Proof) --- */}
      <section className="py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Community Success" subtitle="Real results from our global network of earners." />
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Michael T.", role: "Tree Leader", quote: "The rollover system is genius. I've cycled 3 times this month just by helping my team." },
              { name: "Sarah J.", role: "Task Earner", quote: "I usually just do tasks. It's simple, the dashboard is clean, and payments are on time." },
              { name: "David O.", role: "Networker", quote: "Best binary structure I've seen. The 10-person cap prevents it from stalling." }
            ].map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/3 border border-white/5 p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(star => <Star key={star} size={16} className="text-[#00C853] fill-[#00C853]" />)}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900"/>
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-[#1976D2] text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section id="faq" className="py-24 px-6 bg-black/20">
        <div className="max-w-3xl mx-auto">
          <SectionTitle title="Questions?" subtitle="Everything you need to know about MetaiTap." />
          
          <div className="space-y-4">
            {[
              { q: "Is there a registration fee?", a: "Registration depends on the current admin settings. Check the signup page for current entry requirements." },
              { q: "How often can I withdraw?", a: "Withdrawals are processed monthly. You can request a payout once your balance hits the minimum threshold." },
              { q: "What happens when my tree is full?", a: "You automatically 'cycle' out. You become the head of a new empty tree, and you can fill it again to earn more." },
              { q: "Do I need to refer people to earn?", a: "No. You can earn solely by completing daily tasks. Referrals just accelerate your income via commissions." }
            ].map((faq, i) => (
              <div key={i} className="group bg-white/3 border border-white/10 rounded-xl overflow-hidden">
                <details className="p-6 cursor-pointer">
                  <summary className="flex justify-between items-center font-semibold text-white list-none">
                    {faq.q}
                    <span className="group-open:rotate-180 transition-transform"><Users size={16} className="opacity-0"/>▼</span>
                  </summary>
                  <p className="mt-4 text-gray-400 leading-relaxed text-sm">
                    {faq.a}
                  </p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D47A1]/20 to-transparent -z-10"/>
        
        <div className="max-w-4xl mx-auto bg-[#0D47A1] rounded-[3rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight">Start Your Cycle Today.</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto">Join thousands of users building their wealth through tasks and community.</p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup" className="px-10 py-4 bg-white text-[#0D47A1] rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
                Create Free Account
              </Link>
              <Link href="/auth/login" className="px-10 py-4 bg-[#0D47A1] border border-white/30 text-white rounded-full font-bold text-lg hover:bg-[#1565C0] transition-colors">
                Login
              </Link>
            </div>
            
            <p className="mt-8 text-xs text-blue-200 opacity-60">No credit card required for registration.</p>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 px-6 border-t border-white/5 bg-[#020617] text-sm">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#0D47A1] rounded-lg flex items-center justify-center text-white font-bold">M</div>
              <span className="text-xl font-bold text-white">MetaiTap</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              The next-generation earning platform combining gig-tasks with binary network marketing.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="#" className="hover:text-[#00C853] transition-colors">Features</Link></li>
              <li><Link href="#" className="hover:text-[#00C853] transition-colors">Login</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-500">
              <li><Link href="#" className="hover:text-[#00C853] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#00C853] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[#00C853] transition-colors">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-center items-center text-gray-600">
          <p>© 2025 MetaiTap. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}