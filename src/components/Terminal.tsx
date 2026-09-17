"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const COMMANDS = [
  { cmd: "whoami", delay: 1000, res: "Sourasish Samadder" },
  { cmd: "skills", delay: 2000, res: <span className="text-brand-neon">C++ Python JavaScript React Next.js AI/ML</span> },
  { cmd: "mission", delay: 2000, res: "Build. Learn. Solve. Repeat." },
  { cmd: "./execute_future.sh", delay: 1500, res: <span className="text-green-400">Loading success. Ready for impact.</span> }
];

export function Terminal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const [output, setOutput] = useState<React.ReactNode[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (inView && output.length === 0) {
      let currentIdx = 0;
      
      const runCommand = async () => {
        if (currentIdx >= COMMANDS.length) return;
        
        const command = COMMANDS[currentIdx];
        setIsTyping(true);
        
        // Simulate typing delay
        await new Promise(r => setTimeout(r, command.delay));
        
        setOutput(prev => [
          ...prev, 
          <div key={`cmd-${currentIdx}`} className="mb-4">
            <div className="flex items-center text-foreground/70">
              <span className="text-brand-purple mr-2">➜</span>
              <span className="text-brand-neon mr-2">~</span>
              <span>{command.cmd}</span>
            </div>
            <div className="mt-1 pl-4 text-foreground/90 font-mono">
              {command.res}
            </div>
          </div>
        ]);
        
        setIsTyping(false);
        currentIdx++;
        
        // Schedule next command
        setTimeout(runCommand, 500);
      };

      runCommand();
    }
  }, [inView, output.length]);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-4xl" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="rounded-xl overflow-hidden border border-foreground/10 shadow-2xl bg-background"
        >
          {/* Terminal Header */}
          <div className="flex items-center px-4 py-3 bg-foreground/5 border-b border-foreground/5">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="mx-auto text-xs font-mono text-foreground/40">guest@sourasish: ~</div>
          </div>
          
          {/* Terminal Body */}
          <div className="p-6 font-mono text-sm min-h-[300px]">
            {output}
            {isTyping && (
              <div className="flex items-center text-foreground/70">
                <span className="text-brand-purple mr-2">➜</span>
                <span className="text-brand-neon mr-2">~</span>
                <motion.div 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-4 bg-foreground inline-block"
                />
              </div>
            )}
            {!isTyping && output.length === COMMANDS.length && (
              <div className="flex items-center text-foreground/70 mt-4">
                <span className="text-brand-purple mr-2">➜</span>
                <span className="text-brand-neon mr-2">~</span>
                <motion.div 
                  animate={{ opacity: [1, 0] }} 
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-4 bg-foreground inline-block"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

