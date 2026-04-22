"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Trophy, Activity, ShieldCheck, Star, Zap } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// --- RICH MOCK DATA ---
const leaderboard = [
  { name: "dani****", paid: "₦9,081,545", state: "Lagos" },
  { name: "jose****", paid: "₦8,547,608", state: "Lagos" },
  { name: "kyan****", paid: "₦7,549,808", state: "Ondo" },
  { name: "Oluw****", paid: "₦5,205,323", state: "Lagos" },
  { name: "Arha****", paid: "₦4,583,115", state: "Delta" },
  { name: "Obal****", paid: "₦3,915,966", state: "Oyo" },
  { name: "Chuk****", paid: "₦3,105,200", state: "Enugu" },
  { name: "Musa****", paid: "₦2,850,400", state: "Kano" },
];

const payouts = [
  { name: "Elij****", loc: "Abuja", amt: "₦116,231", time: "2m ago" },
  { name: "wils****", loc: "Delta", amt: "₦32,000", time: "5m ago" },
  { name: "amad****", loc: "Edo", amt: "₦118,000", time: "12m ago" },
  { name: "ibra****", loc: "Lagos", amt: "₦98,000", time: "15m ago" },
  { name: "femi****", loc: "Ibadan", amt: "₦45,000", time: "22m ago" },
  { name: "zain****", loc: "Kaduna", amt: "₦210,000", time: "30m ago" },
  { name: "tobi****", loc: "Lagos", amt: "₦75,500", time: "45m ago" },
  { name: "uche****", loc: "Owerri", amt: "₦12,000", time: "1h ago" },
];

export default function HomePage() {
  return (
    <div className="bg-[#050505] text-white font-sans selection:bg-[#b8860b] selection:text-black overflow-x-hidden">
      
      {/* 1. NAVIGATION */}
      <nav className="fixed top-0 w-full z-[100] px-8 py-5 border-b border-white/5 bg-black/60 backdrop-blur-xl flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-9 h-9 bg-gradient-to-tr from-[#b8860b] to-[#ffd700] rounded-xl flex items-center justify-center text-black font-black shadow-[0_0_20px_rgba(184,134,11,0.4)]">N</div>
          <span className="font-bold text-xl tracking-tighter uppercase">Naira<span className="text-[#b8860b]">Trader</span></span>
        </div>
        <div className="hidden lg:flex gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">
          <Link href="#pricing" className="hover:text-[#b8860b] transition-colors">Buy Account</Link>
          <Link href="/dashboard" className="hover:text-[#b8860b] transition-colors">Dashboard</Link>
          <Link href="#" className="hover:text-[#b8860b] transition-colors">Affiliate</Link>
          <Link href="#" className="hover:text-[#b8860b] transition-colors">Rules</Link>
        </div>
        <Link href="/login">
          <button className="bg-white text-black text-[10px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest hover:bg-[#b8860b] transition-all">Login Portal</button>
        </Link>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="relative pt-48 pb-20 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-[#b8860b]/10 blur-[150px] rounded-full -z-10"></div>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="text-6xl md:text-[110px] font-black tracking-tighter mb-4 leading-[0.85] uppercase">
            OVER <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#ffd700] to-[#8b6508]">₦1.3 BILLION</span><br/>PAID OUT
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            Get funded by the most prestigious prop firm in West Africa. <br/>If you sabi trade, we sabi pay.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-5 mb-24">
            <Link href="/buy-account">
              <button className="bg-[#b8860b] text-black font-black px-12 py-5 rounded-2xl flex items-center gap-3 hover:scale-105 transition-transform shadow-[0_20px_60px_rgba(184,134,11,0.3)]">
                START TRADING <ArrowRight size={20}/>
              </button>
            </Link>
            <Link href="/login">
              <button className="bg-white/5 border border-white/10 px-12 py-5 rounded-2xl font-bold hover:bg-white/10 transition-colors">
                CLIENT AREA
              </button>
            </Link>
          </div>

          {/* CARD PREVIEW */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto max-w-sm"
          >
            <div className="absolute inset-0 bg-[#b8860b] blur-[100px] opacity-20"></div>
            <div className="relative aspect-[1.6/1] bg-gradient-to-br from-gray-100 to-white rounded-[40px] p-10 text-left shadow-2xl flex flex-col justify-between border border-white/20 overflow-hidden">
               <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#b8860b] rounded flex items-center justify-center text-white text-[10px] font-black">N</div>
                    <span className="text-black font-black text-xl tracking-tighter italic">NairaTrader.</span>
                  </div>
                  <Zap size={24} className="text-gray-300"/>
               </div>
               <div>
                  <p className="text-[9px] text-gray-400 font-black tracking-[0.4em] uppercase mb-1">Black Tier Access</p>
                  <p className="text-2xl text-black/90 font-mono tracking-[0.2em]">5600 11** **** 2024</p>
               </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. THE LIVE FEEDS (Updated Hierarchy & Scroll Logic) */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
        
        {/* LEADERBOARD: STATIC HALL OF FAME */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] p-10 relative overflow-hidden h-[620px]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 relative z-10">
            <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
              <Trophy className="text-[#b8860b]" size={24}/> Leaderboard
            </h2>
            {/* NEW DYNAMIC PILL */}
            <div className="text-[9px] font-black text-[#b8860b] bg-[#b8860b]/10 px-4 py-2 rounded-full uppercase tracking-widest border border-[#b8860b]/20 whitespace-nowrap">
              👑 Top 3 Aza Men • 🔥 2+ Payouts in 7 days
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            {leaderboard.slice(0, 6).map((u, i) => {
              const isTop3 = i < 3;
              const rank = i + 1;
              
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex items-center justify-between p-6 rounded-[24px] border transition-all duration-500
                    ${isTop3 
                      ? 'bg-gradient-to-r from-[#b8860b]/20 to-transparent border-[#b8860b]/30 shadow-[0_10px_30px_rgba(184,134,11,0.1)]' 
                      : 'bg-white/[0.02] border-white/5 opacity-60 hover:opacity-100 hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-5">
                    {/* Rank Badge */}
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs
                      ${rank === 1 ? 'bg-[#ffd700] text-black shadow-[0_0_15px_#ffd700]' : 
                        rank === 2 ? 'bg-[#c0c0c0] text-black' : 
                        rank === 3 ? 'bg-[#cd7f32] text-black' : 'bg-white/5 text-gray-500'}`}>
                      {rank}
                    </div>
                    <span className={`font-black tracking-tight ${isTop3 ? 'text-white text-lg' : 'text-gray-400'}`}>
                      {u.name}
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <span className={`font-black font-mono ${isTop3 ? 'text-[#ffd700] text-xl' : 'text-gray-200'}`}>
                      {u.paid}
                    </span>
                    <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{u.state}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RECENT PAYOUTS: INFINITE SCROLL REMAINS */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] p-10 relative overflow-hidden h-[620px]">
          <div className="flex items-center justify-between mb-10 relative z-10">
            <h2 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
              <Activity className="text-green-500" size={24}/> Recent Payouts
            </h2>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Live Feed</span>
            </div>
          </div>
          
          <div className="h-full overflow-hidden relative">
            <motion.div 
              animate={{ y: [0, -1200] }} 
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex flex-col gap-4"
            >
              {[...payouts, ...payouts, ...payouts].map((p, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-green-500/[0.02] border border-green-500/10 rounded-[24px] hover:bg-green-500/[0.05] transition-colors">
                  <div className="flex flex-col">
                    <span className="font-bold text-gray-200">{p.name} <span className="text-gray-500 font-normal">from {p.loc}</span></span>
                    <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest mt-1">{p.time}</span>
                  </div>
                  <span className="font-black text-green-400 text-xl tracking-tighter">{p.amt}</span>
                </div>
              ))}
            </motion.div>
            {/* Fade effect at the bottom for the scroll */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10"></div>
          </div>
        </div>
      </section>

      {/* 4. CHOOSE YOUR ACCOUNT: THE LUXURY MATRIX */}
      <section id="pricing" className="py-40 px-8 bg-[#0a0a0a] border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 italic uppercase leading-none">
              CHOOSE YOUR <span className="text-[#b8860b] block md:inline">EMPIRE.</span>
            </h2>
            <p className="text-gray-500 uppercase tracking-[0.5em] text-[10px] font-black">Flexible Rules • Massive Capital • 24H Payouts</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <PricingCard size="200k" price="₦8,900" />
            <PricingCard size="400k" price="₦18,500" />
            <PricingCard size="600k" price="₦28,000" popular />
            <PricingCard size="800k" price="₦38,000" />
            <PricingCard size="1.5m" price="FREE" scaling />
            <PricingCard size="3m" price="FREE" scaling />
          </div>
        </div>
      </section>

      {/* 5. CERTIFICATES */}
      <section className="py-40 px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-4xl font-black tracking-tighter uppercase mb-20 italic underline decoration-[#b8860b] decoration-8 underline-offset-8">Verified Proof</h3>
          
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={40}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3500 }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-24"
          >
            {['750,000', '1,500,000', '700,000', '2,400,000', '550,000'].map((amt, i) => (
              <SwiperSlide key={i}>
                <div className="group relative aspect-[4/5.5] bg-gradient-to-b from-[#111] to-black border border-white/5 rounded-[48px] p-12 flex flex-col justify-between overflow-hidden hover:border-[#b8860b] transition-all duration-700">
                  <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-20 transition-opacity rotate-12">
                    <ShieldCheck size={250} className="text-[#b8860b]"/>
                  </div>
                  <div className="relative z-10 text-left">
                    <div className="w-10 h-10 bg-[#b8860b]/10 border border-[#b8860b]/20 rounded-xl flex items-center justify-center mb-10">
                       <Check className="text-[#b8860b]" size={20}/>
                    </div>
                    <p className="text-[10px] font-black text-[#b8860b] tracking-[0.4em] uppercase mb-4">Official Release</p>
                    <h4 className="text-6xl font-black text-white mb-3 tracking-tighter italic">₦{amt}</h4>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Successfully Paid to ID #NT560{i+1}</p>
                  </div>
                  <div className="relative z-10 flex justify-between items-end border-t border-white/5 pt-8">
                    <div>
                      <p className="text-xs text-white font-black uppercase tracking-tighter italic">NairaTrader.</p>
                      <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mt-1">Sabi Trade, Sabi Pay</p>
                    </div>
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[8px] font-black border border-white/10 uppercase">Auth</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 px-8 border-t border-white/5 text-center bg-[#030303]">
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-8 h-8 bg-[#b8860b] rounded-lg flex items-center justify-center text-black font-black text-xs">N</div>
          <span className="font-bold text-xl tracking-tighter uppercase">NairaTrader.IS</span>
        </div>
        <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-12">
           <Link href="#">Terms of Use</Link>
           <Link href="#">Privacy Policy</Link>
           <Link href="#">Contact Support</Link>
           <Link href="#">Prop Rules</Link>
        </div>
        <p className="text-gray-700 text-[9px] font-bold uppercase tracking-[0.5em]">Copyright © 2024 • Built for Elite Traders</p>
      </footer>

    </div>
  );
}

// --- SUB-COMPONENTS ---

function PricingCard({ size, price, popular = false, scaling = false }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`relative group p-10 rounded-[48px] border transition-all duration-700 cursor-pointer flex flex-col justify-between h-[450px]
      ${popular ? 'bg-gradient-to-br from-[#b8860b] to-[#8b6508] border-transparent text-black shadow-[0_30px_70px_rgba(184,134,11,0.2)] scale-105 z-10' : 'bg-[#0a0a0a] border-white/5 hover:border-[#b8860b]/30'}`}>
      
      {popular && <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] font-black px-6 py-2.5 rounded-full uppercase tracking-[0.2em] shadow-xl">Most Popular</span>}
      {scaling && <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white/10 text-white text-[9px] font-black px-6 py-2.5 rounded-full uppercase tracking-[0.2em]">Scaling Plan</span>}
      
      <div className="relative">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 border ${popular ? 'bg-black/10 border-black/20' : 'bg-white/5 border-white/10 group-hover:bg-[#b8860b]/10 group-hover:border-[#b8860b]/20 transition-all'}`}>
          <Zap size={24} className={popular ? 'text-black' : 'text-[#b8860b] group-hover:scale-110 transition-transform'}/>
        </div>
        <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-2 ${popular ? 'text-black/60' : 'text-gray-500'}`}>MT5 Funded Access</p>
        <h3 className="text-6xl font-black tracking-tighter italic uppercase">{size}</h3>
      </div>
      
      <div>
        <div className="flex flex-col mb-10 gap-3">
           <div className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-tight ${popular ? 'text-black/70' : 'text-gray-300'}`}><Check size={16}/> 20% Max Drawdown</div>
           <div className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-tight ${popular ? 'text-black/70' : 'text-gray-300'}`}><Check size={16}/> 10% Profit Target</div>
        </div>
        
        <div className="flex items-end justify-between gap-4">
           <div>
              <p className={`text-[9px] font-bold uppercase tracking-widest mb-1 ${popular ? 'text-black/50' : 'text-gray-600'}`}>One-time Fee</p>
              <p className="text-3xl font-black italic tracking-tighter">{price}</p>
           </div>
           <Link href="/buy-account" className="flex-1">
              <button className={`w-full py-5 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] transition-all
                ${popular ? 'bg-black text-white shadow-2xl' : 'bg-white text-black hover:bg-[#b8860b]'}`}>Get Funded</button>
           </Link>
        </div>
      </div>
    </motion.div>
  );
}