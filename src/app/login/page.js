"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function AuthPortal() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#b8860b] flex flex-col justify-center items-center relative overflow-hidden p-6">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#b8860b]/20 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none"></div>

      {/* BACK TO HOME */}
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors z-20">
        <ArrowLeft size={16} /> Return to Home
      </Link>

      <div className="w-full max-w-md relative z-10">
        
        {/* LOGO */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center gap-4 mb-10"
        >
          <div className="w-16 h-16 bg-gradient-to-tr from-[#b8860b] to-[#ffd700] rounded-2xl flex items-center justify-center text-black font-black text-2xl shadow-[0_0_30px_rgba(184,134,11,0.3)]">N</div>
          <span className="font-bold text-3xl tracking-tighter uppercase italic">Naira<span className="text-[#b8860b]">Trader.</span></span>
        </motion.div>

        {/* AUTH CARD */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 shadow-2xl relative overflow-hidden"
        >
          {/* SECURE BADGE */}
          <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
             <ShieldCheck size={200} className="text-[#b8860b]" />
          </div>

          <div className="flex gap-4 mb-10 relative z-10">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-3 text-[11px] font-black uppercase tracking-widest border-b-2 transition-colors ${isLogin ? 'border-[#b8860b] text-white' : 'border-transparent text-gray-600 hover:text-gray-400'}`}
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-3 text-[11px] font-black uppercase tracking-widest border-b-2 transition-colors ${!isLogin ? 'border-[#b8860b] text-white' : 'border-transparent text-gray-600 hover:text-gray-400'}`}
            >
              Create Account
            </button>
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl font-black tracking-tighter uppercase italic mb-2">
              {isLogin ? 'Welcome Back.' : 'Join the Elite.'}
            </h2>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-8">
              {isLogin ? 'Enter your credentials to access your terminal' : 'Register to start your evaluation process'}
            </p>

            {/* THE FORM */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              
              {!isLogin && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                    <User size={18} />
                  </div>
                  <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-[#b8860b] focus:bg-white/10 outline-none transition-all font-medium" />
                </motion.div>
              )}

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                  <Mail size={18} />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-[#b8860b] focus:bg-white/10 outline-none transition-all font-medium" />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
                  <Lock size={18} />
                </div>
                <input type="password" placeholder="Password" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:border-[#b8860b] focus:bg-white/10 outline-none transition-all font-medium" />
              </div>

              {isLogin && (
                <div className="flex justify-end pt-1">
                  <a href="#" className="text-[10px] font-bold text-gray-500 hover:text-[#b8860b] transition-colors uppercase tracking-widest">Forgot Password?</a>
                </div>
              )}

              <div className="pt-4">
                {/* 
                  We use a Link tag here to route the user directly to the dashboard 
                  when they click the button, simulating a successful login! 
                */}
                <Link href="/dashboard" className="block w-full">
                  <button className="w-full bg-[#b8860b] text-black font-black py-4 rounded-2xl uppercase tracking-[0.2em] text-[11px] flex items-center justify-center gap-2 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(184,134,11,0.3)] transition-all">
                    {isLogin ? 'Access Terminal' : 'Create Account'} <ArrowRight size={16} />
                  </button>
                </Link>
              </div>

            </form>
          </div>
        </motion.div>

        {/* FOOTER INFO */}
        <p className="text-center text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em] mt-8">
          Secured by <span className="text-gray-400">NairaTrader.IS</span>
        </p>

      </div>
    </div>
  );
}