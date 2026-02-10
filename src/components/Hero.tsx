'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code2, MonitorPlay, Layout } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-black px-6">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-[70%] h-[70%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-1/4 -right-1/4 w-[70%] h-[70%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 text-center max-w-5xl"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-400 mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-purple-500 animate-ping" />
          Disponible para proyectos OTT
        </motion.div>

        {/* Title */}
        <motion.h1 
          variants={itemVariants}
          className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-tight"
        >
          PABLO J. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">DÁVILA</span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Full Stack Developer especializado en el ecosistema <span className="text-white font-medium">OTT</span>. 
          Transformando la experiencia visual en <span className="text-white border-b border-purple-500/50">WAPA, Roku y Fire TV</span> a través de diseño experimental y código robusto.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 mb-20">
          <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-purple-500 hover:text-white transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            Ver Portafolio
          </button>
          <button className="px-8 py-4 bg-white/5 text-white font-bold rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300 backdrop-blur-md">
            Hablemos
          </button>
        </motion.div>

        {/* Tech Badges */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto pt-10 border-t border-white/5">
          {[
            { icon: MonitorPlay, label: 'OTT Expert', desc: 'Roku & Fire TV' },
            { icon: Code2, label: 'Full Stack', desc: 'React, Node, TS' },
            { icon: Layout, label: 'UI/UX Design', desc: 'Visual Identity' },
            { icon: Terminal, label: 'Backend', desc: 'Infrastructure' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center group cursor-default">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white mb-3 group-hover:bg-purple-500/10 group-hover:border-purple-500/50 transition-colors duration-300">
                <item.icon className="w-6 h-6 group-hover:text-purple-400 transition-colors" />
              </div>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{item.label}</span>
              <span className="text-[10px] text-zinc-600 mt-1">{item.desc}</span>
            </div>
          ))}
        </motion.div>

      </motion.div>

      {/* Experimental Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} 
      />
    </section>
  );
}
