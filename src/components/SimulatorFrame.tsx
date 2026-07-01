import React, { useState, useEffect } from "react";
import { Laptop, Phone, Wifi, Battery, Signal, ArrowRightLeft } from "lucide-react";
import { motion } from "motion/react";

interface SimulatorFrameProps {
  children: React.ReactNode;
}

export default function SimulatorFrame({ children }: SimulatorFrameProps) {
  const [isPhoneView, setIsPhoneView] = useState(true);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
      setCurrentTime(`${displayHours}:${displayMinutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Mesh Gradients from Frosted Glass theme */}
      <div className="absolute -top-[200px] -left-[100px] w-[600px] h-[600px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-40 pointer-events-none aurora-glow" />
      <div className="absolute -bottom-[100px] -right-[100px] w-[500px] h-[500px] bg-emerald-500 rounded-full mix-blend-screen filter blur-[120px] opacity-30 pointer-events-none aurora-glow" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-pink-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none aurora-glow" />

      {/* Floating Toolbar to Switch View Modes */}
      <div className="z-40 mb-6 flex items-center justify-between bg-slate-900/80 backdrop-blur-md px-4 py-2.5 rounded-full border border-slate-800 shadow-xl max-w-sm w-full">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <p className="text-xs font-mono font-medium text-slate-300">
            AURA SIMULATOR v1.4
          </p>
        </div>
        <button
          onClick={() => setIsPhoneView(!isPhoneView)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-600 hover:bg-indigo-500 transition text-white text-xs font-semibold cursor-pointer shadow-md shadow-indigo-900/30"
          id="toggle-simulator-view"
        >
          {isPhoneView ? (
            <>
              <Laptop className="w-3.5 h-3.5" />
              <span>Full Screen</span>
            </>
          ) : (
            <>
              <Phone className="w-3.5 h-3.5" />
              <span>iPhone Frame</span>
            </>
          )}
        </button>
      </div>

      {isPhoneView ? (
        /* Sleek iPhone physical mockup bezel wrapper */
        <div className="relative mx-auto transition-all duration-500 ease-out z-10 select-none">
          {/* Physical Side Buttons */}
          <div className="absolute left-[-3px] top-[140px] w-[3px] h-[40px] bg-indigo-800/80 rounded-l border-l border-indigo-700/50" />
          <div className="absolute left-[-3px] top-[195px] w-[3px] h-[60px] bg-indigo-800/80 rounded-l border-l border-indigo-700/50" />
          <div className="absolute left-[-3px] top-[265px] w-[3px] h-[60px] bg-indigo-800/80 rounded-l border-l border-indigo-700/50" />
          <div className="absolute right-[-3px] top-[195px] w-[3px] h-[80px] bg-indigo-800/80 rounded-r border-r border-indigo-700/50" />

          {/* Device Bezel Shell */}
          <div className="w-[412px] h-[844px] bg-slate-900 rounded-[52px] p-[12px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-[5px] border-slate-800 flex flex-col relative">
            {/* Reflective glass bezel inner borders */}
            <div className="absolute inset-0.5 rounded-[46px] border border-white/5 pointer-events-none" />

            {/* Simulated iPhone Screen Area */}
            <div className="w-full h-full bg-slate-950 rounded-[38px] overflow-hidden flex flex-col relative border border-slate-950">
              
              {/* Dynamic Island and Notch Area */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[110px] h-[28px] bg-black rounded-full z-50 flex items-center justify-between px-3.5 shadow-inner border border-white/5">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-900/80 border border-indigo-800/40" />
                <div className="w-3.5 h-1 bg-neutral-900/90 rounded-full" />
                <div className="w-2 h-2 rounded-full bg-sky-950/90 border border-sky-800/30 flex items-center justify-center">
                  <div className="w-0.5 h-0.5 rounded-full bg-sky-400/60" />
                </div>
              </div>

              {/* Status Bar Container */}
              <div className="h-[44px] shrink-0 w-full flex items-center justify-between px-7 pt-3 bg-slate-950 text-white text-xs select-none z-40">
                <span className="font-semibold tracking-tight text-[11px]">
                  {currentTime.split(" ")[0]}
                </span>
                <div className="flex items-center gap-1.5">
                  <Signal className="w-3.5 h-3.5 text-white/90" />
                  <span className="text-[10px] text-white/80 font-mono">5G</span>
                  <Wifi className="w-3.5 h-3.5 text-white/90" />
                  <div className="flex items-center gap-0.5">
                    <Battery className="w-4 h-4 text-white/95" />
                  </div>
                </div>
              </div>

              {/* Real App Content */}
              <div className="flex-1 w-full overflow-hidden flex flex-col relative bg-slate-950">
                {children}
              </div>

              {/* Home Swipe Indicator Gesture Bar */}
              <div className="h-[20px] w-full bg-slate-950/95 flex items-center justify-center shrink-0 pb-1 z-40 select-none">
                <div className="w-[120px] h-[4.5px] bg-white/40 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Pure fluid web view centered */
        <div className="w-full max-w-md h-[844px] bg-slate-950 border border-slate-800/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col relative z-10">
          <div className="flex-1 w-full overflow-hidden flex flex-col relative">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
