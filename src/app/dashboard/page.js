"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Wallet, Target, ChevronRight, LayoutGrid, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

const myAccounts = [
  { id: 'NT560011', size: '200k', phase: 'Phase 1', status: 'Active', balance: '₦208,500', progress: 75 },
  { id: 'NT560012', size: '400k', phase: 'Funded', status: 'Success', balance: '₦412,000', progress: 100 },
  { id: 'NT560009', size: '1.5m', phase: 'Phase 2', status: 'Active', balance: '₦1,530,000', progress: 40 },
];

export default function DashboardHub() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#b8860b]">
      
      {/* SIDEBAR (Desktop Only) */}
      <aside className="fixed left-0 top-0 h-full w-20 border-r border-white/5 bg-[#0a0a0a] flex flex-col items-center py-10 gap-10 z-50">
        <Link href="/">
          <div className="w-10 h-10 bg-[#b8860b] rounded-xl flex items-center justify-center text-black font-black hover:scale-110 transition-transform">N</div>
        </Link>
        <div className="flex flex-col gap-8 text-gray-500 mt-4">
           <Link href="/dashboard" className="hover:text-[#b8860b] transition-colors"><LayoutGrid className="text-[#b8860b]" /></Link>
           <Link href="#" className="hover:text-white transition-colors"><Wallet /></Link>
           <Link href="#" className="hover:text-white transition-colors"><ShieldAlert /></Link>
        </div>
      </aside>

      <main className="pl-20">
        {/* TOP NAV */}
        <nav className="p-8 flex justify-between items-center border-b border-white/5 bg-[#050505]/80 backdrop-blur-md sticky top-0 z-40">
           <h1 className="text-xl font-black uppercase tracking-tighter">Command Center</h1>
           <Link href="/buy-account">
              <button className="bg-white text-black text-[10px] font-black px-6 py-3 rounded-full uppercase tracking-widest flex items-center gap-2 hover:bg-[#b8860b] transition-colors">
                <Plus size={14}/> New Account
              </button>
           </Link>
        </nav>

        {/* HEADER AREA */}
        <section className="p-10 max-w-7xl mx-auto">
           <div className="mb-12">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic">Welcome Back, <span className="text-[#b8860b]">Moses.</span></h2>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mt-2">Management Console • ID: NT560011</p>
           </div>

           {/* ACCOUNT CARDS GRID */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {myAccounts.map((acc, i) => (
                /* THE FIX: Notice how the Link wraps everything, and the key={i} is on the Link! */
                <Link href={`/dashboard/${acc.id}`} key={i} className="block">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -5 }}
                    className={`group relative p-8 rounded-[40px] border transition-all duration-500 overflow-hidden cursor-pointer h-full flex flex-col justify-between
                      ${acc.phase === 'Funded' 
                        ? 'bg-gradient-to-br from-[#b8860b]/20 to-[#0a0a0a] border-[#b8860b]/30 hover:border-[#b8860b]/60 hover:shadow-[0_10px_40px_rgba(184,134,11,0.15)]' 
                        : 'bg-[#0a0a0a] border-white/5 hover:border-white/20'}`}
                  >
                    <div className="flex justify-between items-start mb-8">
                       <div>
                          <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${acc.phase === 'Funded' ? 'text-[#b8860b]' : 'text-gray-500'}`}>{acc.id}</p>
                          <h3 className="text-4xl font-black tracking-tighter italic uppercase">{acc.size}</h3>
                       </div>
                       <span className={`text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border 
                          ${acc.phase === 'Funded' ? 'bg-[#b8860b] text-black border-[#b8860b]' : 'bg-white/5 text-white border-white/10'}`}>
                          {acc.phase}
                       </span>
                    </div>

                    {/* Progress Section */}
                    <div className="space-y-3 mb-8">
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                          <span className="text-gray-500">Target Progress</span>
                          <span className="text-[#b8860b]">{acc.progress}%</span>
                       </div>
                       <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }} 
                            animate={{ width: `${acc.progress}%` }} 
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-full bg-[#b8860b]"
                          />
                       </div>
                    </div>

                    <div className="flex justify-between items-end">
                       <div>
                          <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest mb-1">Current Balance</p>
                          <p className="text-2xl font-black italic tracking-tighter">{acc.balance}</p>
                       </div>
                       <button className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300
                          ${acc.phase === 'Funded' ? 'bg-[#b8860b] text-black' : 'bg-white/5 text-white group-hover:bg-white group-hover:text-black'}`}>
                          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                       </button>
                    </div>
                  </motion.div>
                </Link>
              ))}
           </div>
        </section>
      </main>
    </div>
  );
}