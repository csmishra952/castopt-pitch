import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, ChevronLeft, Factory, CloudRain, ShieldAlert, 
  TrendingUp, Leaf, Zap, CheckCircle2, XCircle, Database, 
  Server, Cpu, Layers, Activity, Lock, Globe, ArrowRight,
  Code, LineChart, ThermometerSnowflake, Droplets, HardHat
} from 'lucide-react';

// Custom CSS for advanced animations and visual effects
const CustomStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes pulseGlow {
      0% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4); }
      70% { box-shadow: 0 0 0 15px rgba(251, 191, 36, 0); }
      100% { box-shadow: 0 0 0 0 rgba(251, 191, 36, 0); }
    }
    @keyframes growHeight {
      from { height: 0%; opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes growWidth {
      from { width: 0%; opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
    @keyframes scanline {
      0% { transform: translateY(-100%); }
      100% { transform: translateY(100%); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      opacity: 0;
    }
    .animate-slide-in-right {
      animation: slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      opacity: 0;
    }
    .animate-grow-height {
      animation: growHeight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-grow-width {
      animation: growWidth 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-float {
      animation: float 4s ease-in-out infinite;
    }
    .delay-100 { animation-delay: 100ms; }
    .delay-200 { animation-delay: 200ms; }
    .delay-300 { animation-delay: 300ms; }
    .delay-400 { animation-delay: 400ms; }
    .delay-500 { animation-delay: 500ms; }
    .delay-600 { animation-delay: 600ms; }
    .delay-800 { animation-delay: 800ms; }
    .glow-button {
      animation: pulseGlow 2s infinite;
    }
    .bg-grid-pattern {
      background-image: linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 30px 30px;
    }
    .tech-panel {
      background: linear-gradient(145deg, rgba(30,41,59,0.8) 0%, rgba(15,23,42,0.9) 100%);
      box-shadow: inset 0 1px 1px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5);
    }
  `}} />
);

// Animated Counter Component for dynamic numbers
const AnimatedCounter = ({ end, duration = 2000, prefix = "", suffix = "", decimals = 0 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(easeProgress * end);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span>{prefix}{count.toFixed(decimals)}{suffix}</span>;
};

// --- SLIDE COMPONENTS ---

const Slide1Title = () => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-8 relative">
    {/* Floating background elements */}
    <div className="absolute top-1/4 left-1/4 opacity-20 animate-float text-blue-400"><Layers size={80} /></div>
    <div className="absolute bottom-1/4 right-1/4 opacity-20 animate-float text-amber-400 delay-200" style={{animationDelay: '1s'}}><Activity size={100} /></div>
    
    <div className="inline-flex items-center space-x-3 bg-blue-900/50 px-6 py-2 rounded-full border border-blue-500/30 text-blue-300 mb-4 delay-100 animate-fade-in-up">
      <Cpu size={20} className="text-amber-400" />
      <span className="uppercase tracking-widest text-sm font-semibold">L&T CreaTech Challenge 2026</span>
    </div>
    <h1 className="text-[5.5rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight delay-200 animate-fade-in-up leading-tight drop-shadow-lg">
      CastOpt <span className="text-amber-400">AI</span>
    </h1>
    <h2 className="text-3xl font-light text-blue-200 delay-300 animate-fade-in-up bg-blue-900/30 px-6 py-2 rounded-lg border border-blue-800/50">
      Intelligent Precast Cycle Optimization
    </h2>
    <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mt-8 mb-8 delay-400 animate-fade-in-up"></div>
    
    <div className="flex space-x-8 delay-500 animate-fade-in-up">
      <div className="flex items-center space-x-2 text-xl text-gray-300"><Lock size={20} className="text-amber-400"/><span>Eliminating Guesswork</span></div>
      <div className="flex items-center space-x-2 text-xl text-gray-300"><TrendingUp size={20} className="text-amber-400"/><span>Reducing Costs</span></div>
      <div className="flex items-center space-x-2 text-xl text-gray-300"><Leaf size={20} className="text-amber-400"/><span>Lowering Carbon</span></div>
    </div>
  </div>
);

const Slide2Problem = () => (
  <div className="flex flex-col h-full px-12 py-8">
    <h2 className="text-4xl font-bold mb-8 text-white animate-fade-in-up">
      The <span className="text-red-400">Hidden Cost</span> of Uncertainty in Precast
    </h2>
    
    <div className="flex gap-8 h-full">
      {/* Left side: Problem statements */}
      <div className="w-1/2 flex flex-col space-y-6">
        {[
          { icon: Lock, title: "Structural Constraint", desc: "Must reach Target Strength (e.g. 20 MPa) to de-mould. Delays halt the yard.", color: "text-blue-400", border: "border-blue-500/30" },
          { icon: ThermometerSnowflake, title: "Climatic Variability", desc: "Temperature & humidity wildly alter drying times. Winter vs. Summer changes everything.", color: "text-amber-400", border: "border-amber-500/30" },
          { icon: ShieldAlert, title: "The 'Safe Mode' Penalty", desc: "To avoid risk, engineers over-compensate with max steam & extra chemicals.", color: "text-red-400", border: "border-red-500/30" }
        ].map((card, idx) => (
          <div key={idx} className={`p-5 rounded-xl border ${card.border} bg-slate-800/60 flex items-start space-x-4 shadow-lg animate-slide-in-right delay-${(idx + 1) * 100}`}>
            <div className={`p-3 rounded-lg bg-slate-900 shadow-inner ${card.color}`}>
              <card.icon size={28} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{card.title}</h3>
              <p className="text-gray-400 leading-snug text-sm">{card.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Right side: Animated Data Visualization */}
      <div className="w-1/2 tech-panel rounded-2xl border border-slate-700 p-6 flex flex-col animate-fade-in-up delay-400 relative overflow-hidden">
        <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center"><LineChart className="mr-2 text-amber-400" size={20}/> Strength vs. Cost Curve</h3>
        
        <div className="relative flex-grow border-l-2 border-b-2 border-slate-600 ml-6 mb-6">
          {/* Y Axis Label */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-xs text-gray-400 font-bold tracking-widest">STRENGTH (MPa)</div>
          {/* X Axis Label */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-gray-400 font-bold tracking-widest">TIME (HOURS)</div>

          {/* Target Line */}
          <div className="absolute top-1/3 left-0 w-full border-t border-dashed border-emerald-500/50 flex items-center z-10">
            <span className="absolute -left-8 -mt-3 text-xs text-emerald-400 font-bold">20</span>
            <span className="text-xs text-emerald-400 ml-2 -mt-4 bg-slate-900 px-1">Target Strength</span>
          </div>

          {/* Traditional Overcompensation Curve (Red Area) */}
          <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path 
              d="M 0 100 Q 20 80, 40 10 Q 70 5, 100 0" 
              fill="none" 
              stroke="rgba(248, 113, 113, 0.8)" 
              strokeWidth="2"
              className="animate-grow-width"
              style={{ strokeDasharray: 200, strokeDashoffset: 0, animation: 'growWidth 2s ease-out forwards' }}
            />
            {/* Shaded Red Area */}
            <path 
              d="M 0 100 Q 20 80, 40 10 L 40 33 L 0 33 Z" 
              fill="rgba(248, 113, 113, 0.2)" 
              className="animate-fade-in-up delay-600"
            />
          </svg>
          
          <div className="absolute top-4 left-[20%] bg-red-900/80 border border-red-500 text-red-200 text-xs p-2 rounded shadow-lg animate-fade-in-up delay-800 backdrop-blur-sm">
            <strong>Traditional Method</strong><br/>Wastes +₹5,000/m³ in<br/>unnecessary steam/chemicals
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide4Solution = () => (
  <div className="flex flex-col h-full px-12 py-6 text-center">
    <h2 className="text-4xl font-bold mb-2 text-white animate-fade-in-up">
      From Guesswork to <span className="text-amber-400">Prescriptive Intelligence</span>
    </h2>
    <p className="text-gray-400 mb-6 animate-fade-in-up delay-100">The L&T Real-World Use Case</p>
    
    <div className="flex flex-col flex-grow relative gap-6">
      {/* Top Row: The Core Engine */}
      <div className="flex items-center justify-between w-full relative h-40">
        <div className="absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-slate-700 -z-10 -translate-y-1/2">
          <div className="h-full bg-blue-500 w-full opacity-50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/3 h-full bg-amber-400 blur-[2px] animate-[slideInRight_2s_infinite]"></div>
          </div>
        </div>

        <div className="relative bg-slate-800 border-2 border-blue-500/50 p-4 rounded-xl w-64 shadow-xl z-10 animate-fade-in-up delay-200">
          <Database className="text-blue-400 mx-auto mb-2" size={32} />
          <h3 className="text-lg font-bold text-white mb-1">Data Input</h3>
          <p className="text-xs text-gray-400">City + Target MPa + Hours</p>
        </div>

        <div className="relative bg-amber-900/20 border-2 border-amber-500 p-4 rounded-xl w-72 shadow-[0_0_30px_rgba(251,191,36,0.2)] z-10 animate-fade-in-up delay-300 transform scale-105">
          <Cpu className="text-amber-400 mx-auto mb-2 animate-pulse" size={40} />
          <h3 className="text-xl font-bold text-white mb-1">CastOpt Engine</h3>
          <p className="text-xs text-gray-300">SciPy Optimizer + XGBoost ML</p>
        </div>

        <div className="relative bg-slate-800 border-2 border-emerald-500/50 p-4 rounded-xl w-64 shadow-xl z-10 animate-fade-in-up delay-400">
          <Activity className="text-emerald-400 mx-auto mb-2" size={32} />
          <h3 className="text-lg font-bold text-white mb-1">Prescription</h3>
          <p className="text-xs text-gray-400">Exact Mix Recipe & Strategy</p>
        </div>
      </div>

      {/* Bottom Row: The Delhi Case Study */}
      <div className="tech-panel rounded-2xl p-6 border border-slate-700 w-full animate-fade-in-up delay-500 flex flex-col relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-amber-500 to-emerald-500"></div>
        <h4 className="text-left text-amber-400 font-bold text-sm uppercase tracking-widest mb-4 flex items-center">
          <HardHat size={16} className="mr-2"/> Simulation: Delhi Metro Yard (Winter)
        </h4>
        
        <div className="flex justify-between items-stretch gap-4">
          {/* Inputs */}
          <div className="bg-slate-900/80 rounded-lg p-4 flex-1 border border-slate-600">
            <div className="text-xs text-gray-400 mb-3 font-semibold">PARAMETERS</div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300 flex items-center"><ThermometerSnowflake size={14} className="mr-1 text-blue-300"/> API Weather:</span>
              <span className="text-blue-400 font-bold">10°C</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300 flex items-center"><Lock size={14} className="mr-1 text-gray-400"/> Constraint:</span>
              <span className="text-white font-bold">12 Hours</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-300 flex items-center"><Activity size={14} className="mr-1 text-emerald-400"/> Target:</span>
              <span className="text-emerald-400 font-bold">20 MPa</span>
            </div>
          </div>

          <div className="flex items-center justify-center text-gray-500"><ArrowRight size={24}/></div>

          {/* Thousands of iterations visual */}
          <div className="bg-slate-900/80 rounded-lg p-4 w-40 flex flex-col items-center justify-center border border-amber-900 border-dashed">
            <Code size={20} className="text-amber-500/50 mb-2"/>
            <span className="text-amber-500 text-xs font-mono text-center">Simulating<br/>10,000+ combos<br/>in ms...</span>
          </div>

          <div className="flex items-center justify-center text-gray-500"><ArrowRight size={24}/></div>

          {/* The Verdict */}
          <div className="bg-emerald-900/20 rounded-lg p-4 flex-1 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <div className="text-xs text-emerald-400 mb-3 font-semibold">AI OPTIMIZED OUTPUT</div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300 flex items-center"><Droplets size={14} className="mr-1 text-purple-400"/> Accelerator:</span>
              <span className="text-white font-bold">Exact 1.5%</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-300 flex items-center"><CloudRain size={14} className="mr-1 text-blue-400"/> Steam:</span>
              <span className="text-white font-bold">Only 3 hrs</span>
            </div>
            <div className="mt-3 pt-3 border-t border-emerald-800 flex justify-between">
              <span className="text-sm font-bold text-white">Savings:</span>
              <span className="text-emerald-400 font-bold">₹3,000 / segment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide5Uniqueness = () => (
  <div className="flex flex-col h-full px-12 py-8">
    <h2 className="text-4xl font-bold mb-8 text-white animate-fade-in-up">
      Enterprise <span className="text-amber-400">Differentiators</span>
    </h2>
    
    <div className="flex gap-8 h-full">
      {/* Comparative Sliders */}
      <div className="w-[55%] flex flex-col justify-center space-y-6 animate-slide-in-right delay-100 pr-8">
        {[
          { feature: "Climate Integration", traditional: 10, ai: 100, labelT: "Ignored", labelA: "Live API" },
          { feature: "Decision Logic", traditional: 30, ai: 95, labelT: "Static Rules", labelA: "Dynamic Simulation" },
          { feature: "System Evolution", traditional: 5, ai: 100, labelT: "Static", labelA: "Continuous Learning" }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
            <div className="text-sm font-bold text-white mb-3 uppercase tracking-wider">{item.feature}</div>
            
            <div className="space-y-3">
              {/* Traditional Bar */}
              <div className="flex items-center text-xs">
                <span className="w-24 text-red-400">Traditional</span>
                <div className="flex-grow h-2 bg-slate-900 rounded-full overflow-hidden mr-3">
                  <div className="h-full bg-red-500/50" style={{width: `${item.traditional}%`}}></div>
                </div>
                <span className="w-20 text-right text-gray-500">{item.labelT}</span>
              </div>
              
              {/* AI Bar */}
              <div className="flex items-center text-xs">
                <span className="w-24 text-amber-400 font-bold">CastOpt AI</span>
                <div className="flex-grow h-2 bg-slate-900 rounded-full overflow-hidden mr-3">
                  <div className={`h-full bg-gradient-to-r from-amber-500 to-emerald-400 animate-grow-width delay-${(idx+1)*200}`} style={{width: `${item.ai}%`}}></div>
                </div>
                <span className="w-20 text-right text-emerald-400 font-bold">{item.labelA}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Killer Features Grid */}
      <div className="w-[45%] grid grid-cols-2 gap-4 animate-slide-in-right delay-300">
        {[
          { icon: ShieldAlert, title: "Risk-Aware Buffer", desc: "Calculates Confidence Score for civil engineers", color: "blue" },
          { icon: Leaf, title: "ESG Dashboard", desc: "Real-time CO₂ and Energy tracking", color: "emerald" },
          { icon: Layers, title: "What-If Simulator", desc: "Manual tweaking with live graph updates", color: "purple" },
          { icon: Zap, title: "Learning Loop", desc: "Judges love this: retrains on real field data", color: "amber" }
        ].map((feat, idx) => (
          <div key={idx} className={`bg-gradient-to-br from-slate-800 to-slate-900 border border-${feat.color}-500/30 p-5 rounded-xl flex flex-col justify-start relative overflow-hidden group hover:border-${feat.color}-500 transition-colors`}>
            <div className={`absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity`}>
              <feat.icon size={100} className={`text-${feat.color}-400`}/>
            </div>
            <div className={`p-2 bg-${feat.color}-900/30 w-fit rounded-lg mb-3`}>
              <feat.icon size={24} className={`text-${feat.color}-400`} />
            </div>
            <h4 className="text-white font-bold mb-1 text-sm">{feat.title}</h4>
            <p className="text-gray-400 text-xs leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Slide6Architecture = () => (
  <div className="flex flex-col h-full px-12 py-8">
    <h2 className="text-4xl font-bold mb-6 text-white animate-fade-in-up">
      Production-Ready <span className="text-amber-400">Microservices Architecture</span>
    </h2>

    <div className="flex gap-8 h-full">
      {/* Arch Flow Diagram */}
      <div className="w-[45%] tech-panel rounded-3xl p-6 flex flex-col justify-between border border-slate-700 shadow-2xl animate-fade-in-up delay-100">
        {[
          { name: "Next.js + Tailwind", sub: "Manager Dashboard UI", icon: Layers, color: "text-blue-400" },
          { name: "Node.js Gateway", sub: "API Routing & Auth", icon: Server, color: "text-purple-400" },
          { name: "FastAPI + SciPy", sub: "XGBoost ML Optimization Engine", icon: Cpu, color: "text-amber-400" },
          { name: "PostgreSQL/SQLite", sub: "Continuous Learning DB", icon: Database, color: "text-emerald-400" }
        ].map((node, idx, arr) => (
          <React.Fragment key={idx}>
            <div className="flex items-center space-x-4 bg-slate-800/80 p-3 rounded-xl border border-slate-600 z-10 relative">
              <div className="w-12 h-12 rounded-lg bg-slate-900 flex items-center justify-center shadow-inner">
                <node.icon size={24} className={node.color} />
              </div>
              <div>
                <div className="font-bold text-white text-sm">{node.name}</div>
                <div className="text-xs text-gray-400">{node.sub}</div>
              </div>
            </div>
            {idx < arr.length - 1 && (
              <div className="w-full flex justify-center py-1">
                <ArrowRight size={20} className="text-gray-500 rotate-90" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Code / JSON Panel */}
      <div className="w-[55%] flex flex-col animate-slide-in-right delay-300">
        <div className="bg-[#1E1E1E] rounded-t-xl border border-gray-700 p-2 flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-xs text-gray-400 ml-4 font-mono">Response.json (FastAPI)</span>
        </div>
        <div className="bg-[#1E1E1E] border-x border-b border-gray-700 p-6 rounded-b-xl flex-grow overflow-hidden font-mono text-sm shadow-2xl relative">
          <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay pointer-events-none"></div>
          
          <div className="text-gray-300 leading-loose animate-fade-in-up delay-500">
            <span className="text-blue-400">{"{"}</span><br/>
            &nbsp;&nbsp;<span className="text-sky-300">"recommended_recipe"</span>: <span className="text-blue-400">{"{"}</span><br/>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-300">"cement_kg"</span>: <span className="text-amber-300">300</span>,<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-300">"chemicals_pct"</span>: <span className="text-amber-300">1.5</span>,<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-sky-300">"steam_hours"</span>: <span className="text-amber-300">3</span><br/>
            &nbsp;&nbsp;<span className="text-blue-400">{"}"}</span>,<br/>
            &nbsp;&nbsp;<span className="text-emerald-300 bg-emerald-900/30 px-1">"predicted_strength"</span>: <span className="text-amber-300">21.8</span>,<span className="text-gray-500 ml-2">// Target was 20 MPa</span><br/>
            &nbsp;&nbsp;<span className="text-sky-300">"confidence_score"</span>: <span className="text-amber-300">94</span>,<br/>
            &nbsp;&nbsp;<span className="text-sky-300">"risk_level"</span>: <span className="text-emerald-400">"Low"</span>,<br/>
            &nbsp;&nbsp;<span className="text-sky-300">"cost_savings_percent"</span>: <span className="text-amber-300">35</span>,<br/>
            &nbsp;&nbsp;<span className="text-sky-300">"carbon_reduction_pct"</span>: <span className="text-amber-300">28</span><br/>
            <span className="text-blue-400">{"}"}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide7Impact = () => (
  <div className="flex flex-col h-full px-12 py-8">
    <h2 className="text-4xl font-bold mb-10 text-white text-center animate-fade-in-up">
      Business & Environmental <span className="text-emerald-400">Impact</span>
    </h2>
    
    <div className="grid grid-cols-3 gap-6 mb-10">
      {[
        { title: "Cost Reduction", value: 35, suffix: "%", subtitle: "per segment", icon: TrendingUp, color: "text-amber-400", border: "border-amber-500/50", delay: "delay-100" },
        { title: "Faster Turnover", value: 25, suffix: "%", subtitle: "mould availability", icon: Zap, color: "text-blue-400", border: "border-blue-500/50", delay: "delay-200" },
        { title: "CO₂ Reduced", value: 28, suffix: "%", subtitle: "ESG Goal achieved", icon: Leaf, color: "text-emerald-400", border: "border-emerald-500/50", delay: "delay-300" }
      ].map((stat, idx) => (
        <div key={idx} className={`bg-slate-800 rounded-2xl p-6 border ${stat.border} flex flex-col items-center text-center shadow-xl relative overflow-hidden animate-fade-in-up ${stat.delay}`}>
           <stat.icon size={36} className={`${stat.color} mb-4`} />
           <div className={`text-5xl font-black ${stat.color} mb-2`}>
             <AnimatedCounter end={stat.value} suffix={stat.suffix} />
           </div>
           <div className="text-xl font-bold text-white mb-1">{stat.title}</div>
           <div className="text-gray-400 text-sm">{stat.subtitle}</div>
        </div>
      ))}
    </div>

    {/* Bar Chart Visualization */}
    <div className="tech-panel rounded-2xl p-6 border border-slate-700 animate-fade-in-up delay-500 flex items-end justify-center space-x-16 h-48 relative">
      <div className="absolute top-4 left-6 text-sm font-bold text-gray-300">Metric Comparison (Per m³)</div>
      
      {/* Cost Group */}
      <div className="flex items-end space-x-4 h-full pt-8 relative">
        <div className="text-xs text-gray-400 absolute -bottom-6 left-1/2 -translate-x-1/2 w-max">Cost (₹)</div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-red-400 text-xs mb-1 font-bold">₹5000</span>
          <div className="w-16 bg-red-500/30 border border-red-500/50 rounded-t-md animate-grow-height" style={{height: '100%'}}></div>
          <span className="text-gray-500 text-[10px] mt-1 w-max">Traditional</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-amber-400 text-xs mb-1 font-bold">₹2000</span>
          <div className="w-16 bg-amber-500/80 border border-amber-400 rounded-t-md animate-grow-height delay-200" style={{height: '40%'}}></div>
          <span className="text-gray-300 text-[10px] mt-1 font-bold w-max">CastOpt AI</span>
        </div>
      </div>

      <div className="w-px h-32 bg-slate-700 mt-8"></div>

      {/* Carbon Group */}
      <div className="flex items-end space-x-4 h-full pt-8 relative">
        <div className="text-xs text-gray-400 absolute -bottom-6 left-1/2 -translate-x-1/2 w-max">Carbon (kg CO₂)</div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-red-400 text-xs mb-1 font-bold">200 kg</span>
          <div className="w-16 bg-red-500/30 border border-red-500/50 rounded-t-md animate-grow-height delay-100" style={{height: '80%'}}></div>
          <span className="text-gray-500 text-[10px] mt-1 w-max">Traditional</span>
        </div>
        <div className="flex flex-col items-center justify-end h-full">
          <span className="text-emerald-400 text-xs mb-1 font-bold">144 kg</span>
          <div className="w-16 bg-emerald-500/80 border border-emerald-400 rounded-t-md animate-grow-height delay-300" style={{height: '57.6%'}}></div>
          <span className="text-gray-300 text-[10px] mt-1 font-bold w-max">CastOpt AI</span>
        </div>
      </div>
    </div>
  </div>
);

const Slide8Vision = () => (
  <div className="flex flex-col h-full px-12 py-8 text-center items-center justify-center relative">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900 -z-10"></div>
    
    <h2 className="text-5xl font-extrabold mb-6 text-white animate-fade-in-up">
      Ready to Optimize the <span className="text-amber-400">Future</span> of Construction
    </h2>
    <p className="text-xl text-gray-300 mb-16 animate-fade-in-up delay-100 max-w-3xl">
      CastOpt AI natively bridges <span className="text-white font-bold bg-slate-800 px-2 py-1 rounded">Material Science</span> + <span className="text-blue-400 font-bold bg-slate-800 px-2 py-1 rounded">AI Prediction</span> + <span className="text-emerald-400 font-bold bg-slate-800 px-2 py-1 rounded">Business Profitability</span>
    </p>

    <div className="flex justify-center items-center space-x-4 w-full max-w-5xl relative animate-fade-in-up delay-300">
      {/* Animated connecting line */}
      <div className="absolute top-1/2 left-10 right-10 h-1 bg-slate-700 -translate-y-1/2 -z-10">
        <div className="h-full bg-amber-400 w-full animate-[pulseGlow_2s_infinite] opacity-30"></div>
      </div>

      {[
        { phase: "Phase 1", title: "Decision Intelligence", status: "Current MVP", active: true, delay: 'delay-400' },
        { phase: "Phase 2", title: "IoT Digital Twin", status: "Sensor Integration", active: false, delay: 'delay-500' },
        { phase: "Phase 3", title: "Autonomous Yard", status: "ERP Auto-Ordering", active: false, delay: 'delay-600' }
      ].map((step, idx) => (
        <div key={idx} className={`flex-1 flex flex-col items-center animate-fade-in-up ${step.delay}`}>
          <div className="mb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">{step.phase}</div>
          <div className={`w-6 h-6 rounded-full mb-6 z-10 ${step.active ? 'bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.8)] ring-4 ring-amber-400/30' : 'bg-slate-700 border-2 border-slate-600'}`}></div>
          <div className={`p-5 rounded-xl border w-full max-w-[260px] transition-all duration-300 ${step.active ? 'bg-gradient-to-b from-slate-800 to-slate-900 border-amber-500/50 shadow-2xl scale-110' : 'bg-slate-800/40 border-slate-700 opacity-60'}`}>
            <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
            <span className={`text-xs px-3 py-1.5 rounded-full font-semibold ${step.active ? 'bg-amber-900/50 text-amber-400 border border-amber-500/30' : 'bg-slate-700 text-gray-400'}`}>
              {step.status}
            </span>
          </div>
        </div>
      ))}
    </div>

    <button className="mt-20 glow-button bg-gradient-to-r from-amber-500 to-amber-400 text-slate-900 font-extrabold text-xl px-12 py-4 rounded-full flex items-center space-x-3 hover:scale-105 transition-all animate-fade-in-up delay-800 shadow-[0_0_30px_rgba(251,191,36,0.3)]">
      <span>Deploy CastOpt AI</span>
      <ArrowRight size={24} />
    </button>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    <Slide1Title />,
    <Slide2Problem />,
    <Slide4Solution />,
    <Slide5Uniqueness />,
    <Slide6Architecture />,
    <Slide7Impact />,
    <Slide8Vision />
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 0 : prev - 1));
  };

  // Keyboard navigation for presentation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full h-screen bg-[#0B1120] text-slate-50 font-sans overflow-hidden flex flex-col relative bg-grid-pattern selection:bg-amber-400 selection:text-slate-900">
      <CustomStyles />
      
      {/* Header Bar */}
      <header className="flex justify-between items-center px-8 py-4 bg-[#0B1120]/80 backdrop-blur-md border-b border-slate-800 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded flex items-center justify-center font-black text-slate-900 text-lg shadow-lg">C</div>
          <span className="font-extrabold text-xl tracking-wide">CastOpt<span className="text-amber-400">AI</span></span>
        </div>
        <div className="flex space-x-6">
           {/* TEXT UPDATED HERE */}
           <span className="text-xs font-bold text-slate-500 uppercase tracking-widest border border-slate-700 px-3 py-1 rounded-full bg-slate-800/50">L&T CreaTech Pitch Deck</span>
        </div>
      </header>

      {/* Main Slide Content area - 16:9 Aspect Ratio Container for pristine video recording */}
      <main className="flex-grow flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-[1280px] aspect-video bg-gradient-to-br from-slate-900 to-[#0f172a] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative border border-slate-700 rounded-xl">
          {/* Render Current Slide. The key forces a DOM re-mount to re-trigger CSS animations beautifully */}
          <div key={currentSlide} className="w-full h-full">
            {slides[currentSlide]}
          </div>
        </div>
      </main>

      {/* Footer / Navigation Controls */}
      <footer className="px-8 py-5 flex justify-between items-center bg-[#0B1120] border-t border-slate-800 z-50">
        <div className="text-slate-500 text-sm font-semibold w-24">
          {currentSlide + 1} / {slides.length}
        </div>
        
        {/* Animated Progress Bar */}
        <div className="flex-grow max-w-2xl mx-8 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-700 ease-out relative"
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          >
            <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur-sm"></div>
          </div>
        </div>

        <div className="flex space-x-4 w-24 justify-end">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`p-2 rounded-full border transition-all ${currentSlide === 0 ? 'border-slate-800 text-slate-700 cursor-not-allowed' : 'border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-400'}`}
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={`p-2 rounded-full border transition-all ${currentSlide === slides.length - 1 ? 'border-slate-800 text-slate-700 cursor-not-allowed' : 'border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-slate-900 shadow-[0_0_10px_rgba(251,191,36,0.2)]'}`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}