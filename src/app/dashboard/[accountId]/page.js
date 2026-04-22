"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Activity, ShieldAlert, Crosshair, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// Dummy Chart Data
const chartData = [
  { day: 'Mon', balance: 200000 },
  { day: 'Tue', balance: 204500 },
  { day: 'Wed', balance: 202100 },
  { day: 'Thu', balance: 208900 },
  { day: 'Fri', balance: 207000 },
  { day: 'Sat', balance: 215000 },
  { day: 'Sun', balance: 218500 },
];

export default function AccountTerminal({ params }) {
  // This magically grabs the ID from the URL!
  const accountId = params.accountId || "NT560011";

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#b8860b]">
      
      {/* TOP NAVBAR */}
      <nav className="fixed top-0 w-full z-50 px-8 py-4 border-b border-white/5 bg-[#050505]/90 backdrop-blur-xl flex justify-between items-center">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#b8860b] hover:text-black transition-all">
            <ArrowLeft size={18} />
          </Link>
          <div>
             <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b8860b]">Active Terminal</p>
             <h1 className="text-2xl font-black tracking-tighter uppercase italic">{accountId}</h1>
          </div>
        </div>
        <div className="flex gap-4">
           <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-green-500">Connected</span>
           </div>
        </div>
      </nav>

      {/* MAIN DASHBOARD CONTENT */}
      <main className="pt-28 px-8 pb-20 max-w-[1600px] mx-auto">
        
        {/* STATS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <StatBox title="Current Balance" value="₦218,500" sub="+9.25% Total P/L" gold />
          <StatBox title="Equity" value="₦218,500" sub="Floating: ₦0.00" />
          <StatBox title="Win Rate" value="72.4%" sub="42 Trades Taken" />
          <StatBox title="Profit Target" value="₦220,000" sub="₦1,500 Remaining" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* EQUITY CURVE CHART */}
          <div className="lg:col-span-2 bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                 <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                   <TrendingUp className="text-[#b8860b]" size={20}/> Equity Curve
                 </h2>
                 <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">MT5 Server Sync</p>
              </div>
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10">
                Last 7 Days <ChevronDown size={14}/>
              </button>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#b8860b" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#b8860b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" vertical={false} />
                  <XAxis dataKey="day" stroke="#555" fontSize={10} tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis stroke="#555" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `₦${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff1a', borderRadius: '16px', fontWeight: '900' }}
                    itemStyle={{ color: '#b8860b' }}
                  />
                  <Area type="monotone" dataKey="balance" stroke="#b8860b" strokeWidth={4} fillOpacity={1} fill="url(#goldGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* DRAWDOWN GAUGE */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8 flex flex-col items-center justify-center relative">
            <div className="absolute top-8 left-8">
               <h2 className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                 <ShieldAlert className="text-red-500" size={20}/> Drawdown
               </h2>
               <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">20% Maximum Limit</p>
            </div>

            {/* SVG Radial Progress */}
            <div className="relative w-56 h-56 mt-12 flex items-center justify-center">
               <svg className="w-full h-full transform -rotate-90">
                  <circle cx="112" cy="112" r="90" stroke="#ffffff0a" strokeWidth="16" fill="transparent" />
                  <motion.circle 
                    initial={{ strokeDashoffset: 565 }}
                    animate={{ strokeDashoffset: 565 - (565 * 0.12) }} 
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    cx="112" cy="112" r="90" stroke="#b8860b" strokeWidth="16" fill="transparent" 
                    strokeDasharray={565} strokeLinecap="round" 
                  />
               </svg>
               <div className="absolute text-center">
                  <span className="text-5xl font-black tracking-tighter italic">12<span className="text-2xl">%</span></span>
                  <p className="text-[10px] font-black text-[#b8860b] uppercase tracking-[0.2em] mt-1">Utilized</p>
               </div>
            </div>

            <div className="w-full mt-8 bg-white/5 p-4 rounded-2xl flex justify-between items-center">
               <div>
                  <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1">Max Loss Allowed</p>
                  <p className="text-lg font-black tracking-tighter">₦40,000</p>
               </div>
               <div className="text-right">
                  <p className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1">Remaining Buffer</p>
                  <p className="text-lg font-black tracking-tighter text-green-400">₦16,000</p>
               </div>
            </div>
          </div>

        </div>
        
        {/* RECENT TRADES HISTORY */}
        <div className="mt-8 bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8">
           <div className="flex items-center gap-3 mb-8">
             <Crosshair className="text-[#b8860b]" size={20}/>
             <h2 className="text-xl font-black uppercase tracking-tighter">Execution Log</h2>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-gray-500">
                 <tr>
                   <th className="pb-4">Instrument</th>
                   <th className="pb-4">Action</th>
                   <th className="pb-4">Lots</th>
                   <th className="pb-4">Open Price</th>
                   <th className="pb-4">Close Price</th>
                   <th className="pb-4 text-right">Net P/L</th>
                 </tr>
               </thead>
               <tbody className="text-sm font-bold">
                 <TradeRow pair="XAUUSD" type="BUY" lot="2.50" open="2,345.10" close="2,350.50" pl="+₦13,500" positive />
                 <TradeRow pair="US30" type="SELL" lot="5.00" open="39,120.00" close="39,150.00" pl="-₦15,000" />
                 <TradeRow pair="NAS100" type="BUY" lot="10.00" open="18,240.50" close="18,255.00" pl="+₦14,500" positive />
               </tbody>
             </table>
           </div>
        </div>

      </main>
    </div>
  );
}

// Sub-components
function StatBox({ title, value, sub, gold = false }) {
  return (
    <div className={`p-6 rounded-[32px] border ${gold ? 'bg-gradient-to-br from-[#b8860b] to-[#8b6508] border-transparent text-black' : 'bg-[#0a0a0a] border-white/5'}`}>
      <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-2 ${gold ? 'text-black/60' : 'text-gray-500'}`}>{title}</p>
      <h3 className="text-4xl font-black tracking-tighter italic mb-2">{value}</h3>
      <p className={`text-[10px] font-bold uppercase tracking-widest ${gold ? 'text-black/80' : 'text-[#b8860b]'}`}>{sub}</p>
    </div>
  );
}

function TradeRow({ pair, type, lot, open, close, pl, positive }) {
  return (
    <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
      <td className="py-5 font-black text-white">{pair}</td>
      <td className={`py-5 font-black ${type === 'BUY' ? 'text-blue-400' : 'text-red-400'}`}>{type}</td>
      <td className="py-5 text-gray-400">{lot}</td>
      <td className="py-5 text-gray-400">{open}</td>
      <td className="py-5 text-gray-400">{close}</td>
      <td className={`py-5 text-right font-black text-lg tracking-tighter ${positive ? 'text-green-400' : 'text-red-500'}`}>{pl}</td>
    </tr>
  );
}