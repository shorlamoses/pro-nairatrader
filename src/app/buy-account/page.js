"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap, ShieldCheck, Globe, Clock } from 'lucide-react';
import Link from 'next/link';

const plans = [
  { size: "200k", price: "₦8,900" },
  { size: "400k", price: "₦18,500" },
  { size: "600k", price: "₦28,000", popular: true },
  { size: "800k", price: "₦38,000" },
  { size: "1.5m", price: "FREE", tag: "Scaling" },
  { size: "3m", price: "FREE", tag: "Scaling" },
];

export default function BuyAccount() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#b8860b] selection:text-black">
      
      {/* SHARED GLASS NAVBAR */}
      <nav className="fixed top-0 w-full z-50 px-8 py-5 border-b border-white/5 bg-black/60 backdrop-blur-xl flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#b8860b] rounded-lg flex items-center justify-center text-black font-black">N</div>
          <span className="font-bold text-xl tracking-tighter uppercase">Naira<span className="text-[#b8860b]">Trader</span></span>
        </Link>
        <div className="flex gap-6 items-center">
            <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Home</Link>
            <Link href="/dashboard" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Dashboard</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-40 pb-20 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-none mb-6">
            SECURE YOUR <span className="text-[#b8860b]">CAPITAL.</span>
          </h1>
          <p className="text-gray-500 uppercase tracking-[0.4em] text-[10px] font-black">Choose a plan to begin your evaluation</p>
        </motion.div>
      </section>

      {/* PRICING GRID */}
      <section className="max-w-7xl mx-auto px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`relative p-10 rounded-[48px] border transition-all duration-700
                ${plan.popular ? 'bg-gradient-to-br from-[#b8860b] to-[#8b6508] border-transparent text-black scale-105 z-10' : 'bg-[#0a0a0a] border-white/5'}`}
            >
              <div className="mb-12">
                <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-2 ${plan.popular ? 'text-black/60' : 'text-gray-500'}`}>MT5 Prop Plan</p>
                <h3 className="text-6xl font-black tracking-tighter italic uppercase">{plan.size}</h3>
              </div>
              
              <div className="space-y-4 mb-12">
                <Feature check={plan.popular} label="20% Max Drawdown" />
                <Feature check={plan.popular} label="10% Profit Target" />
                <Feature check={plan.popular} label="2 Phase Evaluation" />
                <Feature check={plan.popular} label="No Time Limits" />
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className={`text-[9px] font-bold uppercase tracking-widest mb-1 ${plan.popular ? 'text-black/50' : 'text-gray-600'}`}>One-time Fee</p>
                  <p className="text-3xl font-black italic tracking-tighter">{plan.price}</p>
                </div>
                <button className={`px-8 py-4 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all
                  ${plan.popular ? 'bg-black text-white' : 'bg-white text-black hover:bg-[#b8860b]'}`}>Select</button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DETAILED COMPARISON TABLE */}
        <div className="mt-32">
           <h2 className="text-3xl font-black tracking-tighter uppercase mb-12 text-center italic underline decoration-[#b8860b] decoration-4 underline-offset-8">Full Account Specs</h2>
           <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="p-8 text-[10px] font-black uppercase tracking-widest text-gray-500">Feature</th>
                    <th className="p-8 text-[10px] font-black uppercase tracking-widest text-[#b8860b]">NairaTrader Rules</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold">
                  <TableRow label="Daily Drawdown" value="NONE (Industry First)" />
                  <TableRow label="Trading Days" value="1 Day Minimum" />
                  <TableRow label="Payout Frequency" value="Every 24 Hours" />
                  <TableRow label="Trading Style" value="All Allowed (News, EA, Weekend)" />
                  <TableRow label="Profit Split" value="80% to 90%" />
                </tbody>
              </table>
           </div>
        </div>
      </section>

      <footer className="py-20 text-center border-t border-white/5 opacity-50">
        <p className="text-[10px] font-black tracking-widest uppercase italic">NairaTrader • Precision Capital</p>
      </footer>
    </div>
  );
}

function Feature({ label, check }) {
  return (
    <div className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-tight ${check ? 'text-black/70' : 'text-gray-300'}`}>
      <Check size={16} /> {label}
    </div>
  );
}

function TableRow({ label, value }) {
  return (
    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
      <td className="p-8 text-gray-400">{label}</td>
      <td className="p-8 text-white italic">{value}</td>
    </tr>
  );
}