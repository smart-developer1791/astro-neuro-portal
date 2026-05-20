import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, Cpu, Database, Network, Shield, Zap } from 'lucide-react';

const NODES = [
  { id: 1, x: 50, y: 50, icon: Brain, label: "Cortex", color: "#00ffcc" },
  { id: 2, x: 20, y: 80, icon: Activity, label: "Synapse", color: "#7000ff" },
  { id: 3, x: 80, y: 20, icon: Network, label: "Locus", color: "#00ffcc" },
  { id: 4, x: 80, y: 80, icon: Database, label: "Memory", color: "#7000ff" },
  { id: 5, x: 20, y: 20, icon: Shield, label: "Firewall", color: "#00ffcc" },
  { id: 6, x: 50, y: 15, icon: Cpu, label: "Process", color: "#7000ff" },
  { id: 7, x: 50, y: 85, icon: Zap, label: "Spike", color: "#00ffcc" },
];

const EDGES = [
  [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7],
  [2, 5], [3, 6], [4, 7]
];

export const NetworkVisualizer: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number | null>(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev === null || prev === 7 ? 1 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return <div className="h-96 w-full flex items-center justify-center text-brand-primary">INITIALIZING...</div>;

  return (
    <div className="relative w-full aspect-square md:aspect-[16/9] max-h-[600px] glass-panel rounded-2xl overflow-hidden p-4">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(0,255,204,0.4)_0,transparent_100%)]"></div>
      
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        {EDGES.map(([sourceId, targetId], idx) => {
          const source = NODES.find(n => n.id === sourceId)!;
          const target = NODES.find(n => n.id === targetId)!;
          const isActiveEdge = activeNode === sourceId || activeNode === targetId;
          
          return (
            <motion.line
              key={idx}
              x1={`${source.x}%`}
              y1={`${source.y}%`}
              x2={`${target.x}%`}
              y2={`${target.y}%`}
              stroke={isActiveEdge ? "#00ffcc" : "rgba(255,255,255,0.1)"}
              strokeWidth={isActiveEdge ? 2 : 1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: 1, 
                opacity: isActiveEdge ? 1 : 0.3 
              }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          );
        })}
      </svg>

      {NODES.map((node) => {
        const Icon = node.icon;
        const isActive = activeNode === node.id;
        
        return (
          <motion.div
            key={node.id}
            className={`absolute flex flex-col items-center justify-center cursor-pointer transform -translate-x-1/2 -translate-y-1/2`}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => setActiveNode(node.id)}
            whileHover={{ scale: 1.2 }}
            animate={{ 
              scale: isActive ? 1.1 : 1,
              filter: isActive ? `drop-shadow(0 0 10px ${node.color})` : 'none'
            }}
          >
            <div className={`p-3 rounded-full glass-panel border ${isActive ? 'border-brand-primary bg-brand-primary/10' : 'border-white/10'}`}>
              <Icon className={isActive ? "text-brand-primary" : "text-gray-400"} size={24} />
            </div>
            <motion.span 
              className={`mt-2 font-mono text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: isActive ? 1 : 0.6 }}
            >
              {node.label}
            </motion.span>
          </motion.div>
        );
      })}

      {/* Terminal Overlay */}
      <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 glass-panel border border-brand-primary/20 p-4 rounded-lg">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></div>
          <span className="font-mono text-xs text-brand-primary">SYSTEM LOG</span>
        </div>
        <div className="font-mono text-xs text-gray-400 space-y-1 h-16 overflow-hidden flex flex-col justify-end">
          <p>&gt; Connecting to {NODES.find(n => n.id === activeNode)?.label}...</p>
          <p className="text-white">&gt; Handshake verified.</p>
          <p>&gt; Stream rate: {(Math.random() * 100 + 900).toFixed(2)} TB/s</p>
        </div>
      </div>
    </div>
  );
};
