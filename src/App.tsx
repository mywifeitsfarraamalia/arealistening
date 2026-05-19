import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Clock, 
  Settings, 
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  Zap,
  Sparkles,
  Fingerprint,
  Cat
} from 'lucide-react';
import clsx from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const BentoCard = ({ 
  children, 
  className, 
  delay = 0, 
  color = "bg-white",
  interactive = true 
}: { 
  children: React.ReactNode, 
  className?: string, 
  delay?: number,
  color?: string,
  interactive?: boolean
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9, y: 30 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ 
      duration: 0.8, 
      delay, 
      ease: [0.16, 1, 0.3, 1] 
    }}
    whileHover={interactive ? { y: -5, transition: { duration: 0.2 } } : {}}
    className={cn(
      "border-2 border-black soft-brutalism-shadow md:soft-brutalism-shadow p-6 relative overflow-hidden flex flex-col justify-between",
      color,
      className
    )}
  >
    {children}
  </motion.div>
);

const SocialItem = ({ 
  href, 
  icon: Icon, 
  label, 
  color 
}: { 
  href: string, 
  icon: any, 
  label: string, 
  color: string 
}) => (
  <motion.a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    whileHover={{ x: 5 }}
    className={cn(
      "flex items-center justify-between p-3 border-b border-black last:border-b-0 group cursor-pointer"
    )}
  >
    <div className="flex items-center gap-3">
      <div className={cn("p-2 border border-black soft-brutalism-shadow-sm", color)}>
        <Icon size={18} />
      </div>
      <span className="font-mono text-xs font-bold uppercase tracking-widest">{label}</span>
    </div>
    <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
  </motion.a>
);

export default function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: false 
  });

  return (
    <div className="min-h-screen grainy-bg bg-neo-cream text-black selection:bg-neo-blue selection:text-white p-4 md:p-10 flex flex-col items-center">
      
      {/* LIQUID GLASS NAV */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-100 w-[calc(100%-2rem)] max-w-4xl liquid-glass rounded-2xl p-3 md:px-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="w-10 h-10 bg-black flex items-center justify-center rounded-xl soft-brutalism-shadow-sm border border-white/20"
          >
             <Fingerprint className="text-white" size={20} />
          </motion.div>
          <span className="font-display font-black text-xl tracking-tighter italic select-none">LINCODE.</span>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8 font-mono text-[9px] font-black uppercase tracking-widest leading-none">
          <div className="hidden sm:flex flex-col items-end opacity-40">
            <span>EST. 2024</span>
          </div>
          <div className="h-6 w-px bg-black/10 hidden sm:block"></div>
          <span className="flex items-center gap-2 bg-neo-green/10 text-neo-green px-3 py-1.5 rounded-full border border-neo-green/20">
            <div className="w-1.5 h-1.5 bg-neo-green rounded-full animate-pulse"></div>
            ENCRYPTED
          </span>
        </div>
      </motion.nav>

      {/* Spacing for fixed nav */}
      <div className="h-28"></div>

      {/* CENTERED BENTO GRID */}
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 auto-rows-min md:grid-rows-12 gap-5 min-h-screen md:min-h-200">
        
        {/* PROFILE BLOCK */}
        <BentoCard 
          className="md:col-span-4 md:row-span-6 bg-white"
          delay={0.1}
        >
          <div className="flex flex-col items-center text-center h-full gap-2">
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-neo-pink translate-x-2 translate-y-2 border-2 border-black rounded-lg"></div>
              <img 
                src="https://res.cloudinary.com/dvslkv55m/image/upload/v1779173201/lincode.png" 
                alt="Lincode" 
                className="w-28 h-28 md:w-32 md:h-32 rounded-lg border-2 border-black relative z-10 bg-neo-yellow"
              />
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute -top-3 -right-3 w-10 h-10 bg-white border-2 border-black rounded-full z-20 flex items-center justify-center"
              >
                <Sparkles size={16} className="text-neo-orange" />
              </motion.div>
            </div>
            
            <h1 className="font-display font-black text-2xl md:text-3xl mb-1 tracking-tighter uppercase italic leading-none">Lincode.daily</h1>
            <p className="font-mono text-[8px] md:text-[9px] uppercase font-black tracking-[0.3em] text-neo-blue mb-4">Visual Architect</p>
            
            <div className="w-full text-left space-y-3 grow">
                <div className="p-3 md:p-4 border-2 border-black bg-neo-cream/50 relative soft-brutalism-shadow-sm min-h-22.5 flex items-center overflow-hidden">
                <div className="absolute -top-3 left-4 px-2 bg-black text-white font-mono text-[8px] font-bold uppercase tracking-widest leading-none py-1">MANIFESTO.v2</div>
                <p className="text-[11px] md:text-sm font-bold leading-relaxed font-sans italic selection:bg-neo-pink">
                  Constructing digital ecosystems where brutalist honesty meets sophisticated minimalism. Architecting the next evolution of visual interfaces.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pb-2">
                <div className="p-2 border border-black bg-white">
                   <p className="font-mono text-[7px] font-black uppercase opacity-40 mb-0.5">Focus</p>
                   <p className="font-display font-bold text-[9px] uppercase italic">Raw Aesthetics</p>
                </div>
                <div className="p-2 border border-black bg-white">
                   <p className="font-mono text-[7px] font-black uppercase opacity-40 mb-0.5">Output</p>
                   <p className="font-display font-bold text-[9px] uppercase italic">Digital Art</p>
                </div>
              </div>
            </div>

            <div className="mt-2 pt-3 border-t border-black w-full flex items-center justify-between opacity-30">
               <span className="font-mono text-[8px] font-bold uppercase tracking-tighter">STATUS: EXPLORING</span>
               <div className="flex gap-1">
                 {[1,2,3].map(i => (
                   <div key={i} className="w-1 h-1 bg-black rounded-full"></div>
                 ))}
               </div>
            </div>
          </div>
        </BentoCard>

        {/* HERO / STATUS BLOCK */}
        <BentoCard 
          className="md:col-span-8 md:row-span-7 bg-neo-yellow"
          delay={0.2}
          color="bg-neo-yellow"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 px-3 py-1 border-2 border-black bg-black text-white font-mono text-[9px] font-black tracking-widest leading-none">
              <span className="w-2 h-2 bg-neo-green rounded-full animate-pulse"></span>
              RECALIBRATING_LAB
            </div>
            <div className="font-mono text-[10px] font-black opacity-20 hidden sm:block uppercase tracking-widest italic">SYSTEM_VER: 4.8.2</div>
          </div>
          
          <div className="grow flex flex-col justify-center py-6 md:py-12">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h2 className="font-display font-black text-5xl md:text-[100px] leading-[0.75] tracking-tighter uppercase italic mb-8 md:mb-12 selection:bg-black selection:text-white">
                FUTURE<br/>
                <span className="text-white drop-shadow-[4px_4px_0px_#000] md:drop-shadow-[7px_7px_0px_#000]">READY</span>
              </h2>
            </motion.div>
            
            <div className="flex flex-col md:flex-row gap-6 md:items-center">
              <div className="w-12 h-0.5 bg-black hidden md:block"></div>
              <p className="font-mono text-[11px] md:text-sm font-bold uppercase leading-tight max-w-sm tracking-tight text-black/90">
                The laboratory is currently under deep-structure modification. Phase 4 deployment is imminent.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t-2 border-black pt-6 md:mt-8 gap-6">
            <div className="flex items-center gap-4">
               <div className="flex -space-x-1">
                 {[1,2,3,4].map(i => <div key={i} className="w-5 h-5 bg-black border border-white"></div>)}
               </div>
               <span className="font-mono text-[9px] font-bold opacity-40 uppercase tracking-widest whitespace-nowrap">Cluster: 0x92f - OK</span>
            </div>
            <motion.a
              href="https://lincode.dev"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ 
                x: 5, 
                backgroundColor: "#000", 
                color: "#fff", 
                scale: 1.02 
              }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-3 bg-white px-8 py-3 border-2 border-black soft-brutalism-shadow font-display font-black text-xs uppercase italic transition-all group w-full sm:w-auto cursor-pointer"
            >
              SUBSCRIBE_LOGS

              <ArrowUpRight 
                size={16} 
                className="group-hover:rotate-45 transition-transform duration-300" 
              />
            </motion.a>
          </div>
        </BentoCard>

        {/* CLOCK BLOCK */}
        <BentoCard 
          className="md:col-span-4 md:row-span-3 bg-neo-blue text-white"
          delay={0.3}
          color="bg-neo-blue text-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest">EPOCH_SYNC</span>
            </div>
            <Zap size={14} className="text-neo-yellow fill-neo-yellow animate-pulse" />
          </div>
          <div className="grow flex items-center justify-center">
            <div className="text-5xl md:text-6xl font-display font-black tracking-tighter tabular-nums text-center">
              {formattedTime}
            </div>
          </div>
        </BentoCard>

        {/* SOCIAL LINKS BLOCK */}
        <BentoCard 
          className="md:col-span-4 md:row-span-5 bg-white p-0"
          delay={0.4}
        >
          <div className="p-6 border-b-2 border-black flex items-center justify-between bg-neo-pink">
            <h3 className="font-display font-black text-xl uppercase italic tracking-tighter">PROTOCOLS</h3>
            <Fingerprint size={20} />
          </div>
          <div className="flex flex-col h-full bg-neo-cream/10">
            <SocialItem href="https://www.linkedin.com/in/dylien/" icon={Linkedin} label="LINKEDIN" color="bg-neo-blue text-white" />
            <SocialItem href="https://github.com/4shiesyntax" icon={Github} label="GITHUB" color="bg-neo-yellow text-black" />
            <SocialItem href="https://www.instagram.com/devxpxnyctrl_/" icon={Instagram} label="INSTAGRAM" color="bg-white text-black" />
            <div className="grow p-6 flex flex-col justify-end gap-3">
               <p className="font-mono text-[8px] font-black uppercase opacity-20 tracking-tighter">DATA_STREAM: ENCRYPTED_CHANNEL</p>
               <div className="w-full h-[1.5px] bg-black opacity-10"></div>
            </div>
          </div>
        </BentoCard>

        {/* CURIOSITY / QUOTE */}
        <BentoCard 
          className="md:col-span-4 md:row-span-5 bg-black text-white"
          delay={0.6}
          color="bg-black text-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-neo-pink" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-neo-pink">VISION_CORE</span>
            </div>
            <div className="w-2 h-2 bg-neo-pink rounded-full blur-[2px]"></div>
          </div>
          
          <div className="grow flex flex-col justify-center">
             <p className="font-serif italic text-4xl mb-4 leading-none text-neo-cream">"The magic is in the details."</p>
             <p className="font-display font-black text-xl md:text-3xl uppercase italic leading-none tracking-tighter">
              LESS BUT<br/><span className="text-neo-yellow">STRIKING.</span>
            </p>
          </div>

          <div className="mt-8 flex items-center gap-2 opacity-20">
             <div className="grow h-px bg-white"></div>
             <div className="w-1.5 h-1.5 bg-white rotate-45"></div>
          </div>
        </BentoCard>

        {/* CAT ANIMATION BLOCK */}
        <BentoCard 
          className="md:col-span-4 md:row-span-3 bg-neo-green overflow-hidden group"
          delay={0.5}
          color="bg-neo-green"
          interactive={false}
        >
          {/* Background Glow */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.08, 0.16, 0.08],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-white blur-3xl"
          />

          <div className="flex items-center justify-between mb-2 relative z-10">
            <div className="flex items-center gap-2">
                <Cat size={14} className="text-white" />
                <span className="font-mono text-[9px] font-black uppercase tracking-widest text-white">
                  PLAY_MODE: ON
                </span>
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-3 h-3 border border-white rounded-full"
            />
          </div>
          
          <div className="grow relative flex items-center justify-center overflow-hidden">
            
            {/* Floating Particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -80],
                  opacity: [0, 0.7, 0],
                  x: [0, Math.random() * 30 - 15],
                }}
                transition={{
                  duration: 2 + i * 0.4,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
                className="absolute bottom-0 w-1 h-1 bg-white rounded-full"
                style={{
                  left: `${10 + i * 10}%`,
                }}
              />
            ))}

            {/* Laser Ball */}
            <motion.div 
              animate={{ 
                x: [-120, 120, -120],
                y: [-30, 30, -20, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute z-20"
            >
              <div className="relative">
                <div className="w-5 h-5 bg-neo-yellow border-2 border-black rounded-full" />
                <div className="absolute inset-0 bg-neo-yellow rounded-full blur-md opacity-70" />
              </div>
            </motion.div>

            {/* Cat Wrapper */}
            <motion.div
              animate={{ 
                y: [0, -6, 0],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >

              {/* Shadow */}
              <motion.div
                animate={{
                  scaleX: [1, 0.85, 1],
                  opacity: [0.2, 0.1, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full blur-sm"
              />

              {/* Main Cat */}
              <motion.div
                animate={{ 
                  rotate: [-4, 4, -4],
                  x: [0, 8, -8, 0],
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative"
              >
                <Cat 
                  size={72} 
                  className="text-white drop-shadow-[5px_5px_0_rgba(0,0,0,0.2)]" 
                />

                {/* Eyes */}
                <motion.div
                  animate={{
                    opacity: [1, 0.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute top-[28px] left-[22px] flex gap-4"
                >
                  <div className="w-1.5 h-1.5 bg-neo-yellow rounded-full" />
                  <div className="w-1.5 h-1.5 bg-neo-yellow rounded-full" />
                </motion.div>

                {/* Tail */}
                <motion.div 
                  animate={{ 
                    rotate: [-20, 20, -20],
                    scaleY: [1, 1.1, 1],
                  }}
                  transition={{ 
                    duration: 0.8, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-[42px] -left-4 w-8 h-1.5 bg-white rounded-full origin-right shadow-sm"
                />

                {/* Ears Bounce */}
                <motion.div
                  animate={{
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0"
                >
                  <div className="absolute top-1 left-4 w-2 h-2 border-t-2 border-l-2 border-white rotate-45" />
                  <div className="absolute top-1 right-4 w-2 h-2 border-t-2 border-r-2 border-white -rotate-45" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom HUD */}
          <div className="mt-4 flex items-center gap-2 relative z-10">
            <motion.div
              animate={{
                width: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="h-px bg-white opacity-40"
            />
            <span className="font-mono text-[7px] font-bold opacity-50 uppercase tracking-widest leading-none whitespace-nowrap">
              CAT_CORE.v5
            </span>
          </div>
        </BentoCard>

      </div>

      {/* FOOTER - CLEAN & SIMPLE */}
      <footer className="w-full max-w-5xl mt-8 md:mt-12 mb-6 px-6">
        <div className="border-t-2 border-black pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-0.5">
            <p className="font-display font-black text-xl md:text-2xl italic uppercase tracking-tighter">
              LIN<span className="text-neo-blue">CODE</span>
            </p>
            <p className="font-mono text-[7px] md:text-[8px] font-bold uppercase tracking-widest opacity-40">
              Visual Architect & Front-End Developer
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-0.5">
            <p className="font-mono text-[6px] md:text-[7px] font-black uppercase opacity-20 tracking-[0.3em]">Direct_Contact</p>
            <a 
              href="mailto:hello@lincode.dev" 
              className="font-display font-black text-base md:text-xl italic uppercase tracking-tighter text-neo-pink hover:text-black transition-colors"
            >
              hello@lincode.dev
            </a>
          </div>
        </div>

        <div className="mt-6 md:mt-8 flex flex-col md:flex-row justify-between items-center gap-3 border-t border-black/5 pt-4">
          <p className="font-mono text-[6px] md:text-[7px] font-black uppercase tracking-widest opacity-30">
            © 2026 Lincode All Right Reserved.
          </p>
          <div className="flex gap-1.5">
             {[1, 2, 3].map(i => (
               <div key={i} className="w-1 h-1 bg-black rounded-full opacity-5"></div>
             ))}
          </div>
        </div>
      </footer>

      {/* DECORATIVE FLOATING ELEMENTS */}
      <div className="fixed -bottom-10 -left-10 w-40 h-40 border-2 border-black rounded-full opacity-5 pointer-events-none"></div>
      <div className="fixed top-1/2 -right-20 w-80 h-1 border-t border-black rotate-45 opacity-5 pointer-events-none"></div>
    </div>
  );
}
