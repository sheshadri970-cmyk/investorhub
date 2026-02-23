import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Download, ArrowRight, Activity, Target, BarChart3 } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { staggerContainer, staggerItem, slideUp, cardHover, imageZoom, stickyReveal, galleryItem } from '@/animations/variants';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const hubs = [
  {
    id: 1, label: 'Health & Longevity', shortLabel: 'Health',
    color: '#F97316', x: 50, y: 30,
    companies: ['VitaNova Biotech', 'NeuroPulse AI', 'MediVoyage International'],
  },
  {
    id: 2, label: 'Wellness & Medical Tourism', shortLabel: 'Wellness',
    color: '#DC2626', x: 20, y: 55,
    companies: ['AuraWell Retreats', 'MediVoyage International'],
  },
  {
    id: 3, label: 'Eco Tourism & Cultural Ventures', shortLabel: 'Eco',
    color: '#FB923C', x: 50, y: 70,
    companies: ['EcoSphere Expeditions', 'Heritage Trails Global'],
  },
  {
    id: 4, label: 'Concierge & Lifestyle', shortLabel: 'Lifestyle',
    color: '#F97316', x: 80, y: 55,
    companies: ['EliteAxis Concierge', 'AeroElite Aviation'],
  },
  {
    id: 5, label: 'Strategic Business & Investor Services', shortLabel: 'Strategic',
    color: '#DC2626', x: 80, y: 30,
    companies: ['CapitalBridge Advisory', 'SummitCore Ventures'],
  },
];

const companiesData: Record<string, {
  overview: string; funding: number; equity: number; market: string;
  revenue: string; risk: number; growth: { month: string; value: number }[];
}> = {
  'VitaNova Biotech': {
    overview: 'Pioneering longevity therapeutics with breakthrough cellular regeneration technology. Pre-clinical stage with 3 patents filed.',
    funding: 12500000, equity: 18, market: '$420B global longevity market by 2030',
    revenue: 'SaaS licensing + royalty model. 3-year runway post-funding.',
    risk: 35,
    growth: [
      { month: 'Q1', value: 100 }, { month: 'Q2', value: 180 }, { month: 'Q3', value: 290 },
      { month: 'Q4', value: 420 }, { month: 'Q5', value: 620 }, { month: 'Q6', value: 880 },
    ],
  },
  'NeuroPulse AI': {
    overview: 'AI-driven cognitive health platform for early neurological disorder detection with 92% accuracy rate.',
    funding: 8000000, equity: 22, market: '$180B digital health market',
    revenue: 'B2B SaaS + clinical partnerships. $2M ARR projected Year 2.',
    risk: 42,
    growth: [
      { month: 'Q1', value: 80 }, { month: 'Q2', value: 145 }, { month: 'Q3', value: 240 },
      { month: 'Q4', value: 380 }, { month: 'Q5', value: 510 }, { month: 'Q6', value: 720 },
    ],
  },
  'MediVoyage International': {
    overview: 'Premium medical tourism concierge connecting HNWIs with world-class international healthcare facilities.',
    funding: 5000000, equity: 15, market: '$145B medical tourism industry',
    revenue: 'Commission-based + premium memberships. Profitable in Year 1.',
    risk: 22,
    growth: [
      { month: 'Q1', value: 200 }, { month: 'Q2', value: 310 }, { month: 'Q3', value: 450 },
      { month: 'Q4', value: 580 }, { month: 'Q5', value: 740 }, { month: 'Q6', value: 950 },
    ],
  },
  'AuraWell Retreats': {
    overview: 'Luxury wellness retreat network spanning 12 countries, blending ancient healing with modern diagnostics.',
    funding: 7500000, equity: 20, market: '$1.2T global wellness economy',
    revenue: 'Direct bookings + white-label B2B. 35% gross margins.',
    risk: 28,
    growth: [
      { month: 'Q1', value: 150 }, { month: 'Q2', value: 280 }, { month: 'Q3', value: 390 },
      { month: 'Q4', value: 520 }, { month: 'Q5', value: 680 }, { month: 'Q6', value: 890 },
    ],
  },
  'EcoSphere Expeditions': {
    overview: 'Impact-driven eco-tourism operator with carbon-neutral expeditions across 20+ UNESCO heritage destinations.',
    funding: 4000000, equity: 25, market: '$338B sustainable tourism market',
    revenue: 'Per-expedition pricing + corporate ESG partnerships.',
    risk: 30,
    growth: [
      { month: 'Q1', value: 120 }, { month: 'Q2', value: 200 }, { month: 'Q3', value: 320 },
      { month: 'Q4', value: 460 }, { month: 'Q5', value: 580 }, { month: 'Q6', value: 750 },
    ],
  },
  'Heritage Trails Global': {
    overview: 'Curated cultural immersion journeys preserving indigenous heritage while generating community revenue.',
    funding: 3000000, equity: 30, market: '$60B cultural tourism niche',
    revenue: 'Subscription travel club + custom itinerary fees.',
    risk: 25,
    growth: [
      { month: 'Q1', value: 90 }, { month: 'Q2', value: 160 }, { month: 'Q3', value: 250 },
      { month: 'Q4', value: 380 }, { month: 'Q5', value: 490 }, { month: 'Q6', value: 650 },
    ],
  },
  'EliteAxis Concierge': {
    overview: 'Ultra-premium lifestyle management for UHNWI. 24/7 global concierge with AI-enhanced personal assistants.',
    funding: 6000000, equity: 12, market: '$450B luxury services market',
    revenue: 'Annual membership $50K–$200K + transaction fees.',
    risk: 18,
    growth: [
      { month: 'Q1', value: 300 }, { month: 'Q2', value: 450 }, { month: 'Q3', value: 620 },
      { month: 'Q4', value: 800 }, { month: 'Q5', value: 1000 }, { month: 'Q6', value: 1280 },
    ],
  },
  'AeroElite Aviation': {
    overview: 'Fractional private aviation marketplace with blockchain-verified ownership and real-time availability.',
    funding: 15000000, equity: 10, market: '$42B private aviation market',
    revenue: 'Fractional sales + monthly management fees. $8M current ARR.',
    risk: 38,
    growth: [
      { month: 'Q1', value: 400 }, { month: 'Q2', value: 600 }, { month: 'Q3', value: 850 },
      { month: 'Q4', value: 1100 }, { month: 'Q5', value: 1400 }, { month: 'Q6', value: 1800 },
    ],
  },
  'CapitalBridge Advisory': {
    overview: 'Cross-border M&A advisory with a proprietary deal-matching algorithm connecting emerging market assets to global LPs.',
    funding: 9000000, equity: 14, market: '$130B global M&A advisory fees',
    revenue: 'Success fee 1.5–3% + retainer. $3.5M current ARR.',
    risk: 32,
    growth: [
      { month: 'Q1', value: 250 }, { month: 'Q2', value: 380 }, { month: 'Q3', value: 540 },
      { month: 'Q4', value: 720 }, { month: 'Q5', value: 920 }, { month: 'Q6', value: 1200 },
    ],
  },
  'SummitCore Ventures': {
    overview: 'Emerging markets PE fund targeting high-growth SMEs across Southeast Asia and Africa with 5-year exit horizon.',
    funding: 20000000, equity: 8, market: '$5.8T emerging market PE opportunity',
    revenue: '2% management fee + 20% carry. GP commitment aligned.',
    risk: 45,
    growth: [
      { month: 'Q1', value: 500 }, { month: 'Q2', value: 720 }, { month: 'Q3', value: 1000 },
      { month: 'Q4', value: 1350 }, { month: 'Q5', value: 1750 }, { month: 'Q6', value: 2200 },
    ],
  },
};

const formatCurrency = (val: number) => {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(1)}M`;
  return `$${(val / 1_000).toFixed(0)}K`;
};

const AnimatedCounter = ({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{prefix}{count >= 1_000_000 ? `${(count / 1_000_000).toFixed(1)}M` : count >= 1_000 ? `${(count / 1_000).toFixed(0)}K` : count}{suffix}</span>;
};

const InvestPage = () => {
  const [activeHub, setActiveHub] = useState<number | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [hoveredHub, setHoveredHub] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const centerHub = { x: 50, y: 50 };

  return (
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span variants={staggerItem} className="font-rajdhani tracking-widest uppercase text-sm" style={{ color: 'hsl(180, 85%, 55%)' }}>Interactive Energy Map</motion.span>
          <motion.h1 variants={staggerItem} className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-3 mb-4">
            Investment <span className="text-gradient-cyan">Universe</span>
          </motion.h1>
          <motion.p variants={staggerItem} className="font-inter text-muted-foreground max-w-xl mx-auto">
            Click any energy hub to explore portfolio companies and investment opportunities.
          </motion.p>
        </motion.div>

        {/* Energy Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative glass-panel-cyan rounded-2xl overflow-hidden"
          style={{ height: '560px' }}
        >
          {/* SVG Energy Lines */}
          <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DC2626" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0.6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="0.3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {hubs.map((hub) => (
              <line
                key={hub.id}
                x1={centerHub.x} y1={centerHub.y}
                x2={hub.x} y2={hub.y}
                stroke="url(#lineGrad)"
                strokeWidth={hoveredHub === hub.id || activeHub === hub.id ? "0.5" : "0.2"}
                strokeDasharray="2 1"
                filter="url(#glow)"
                style={{
                  transition: 'stroke-width 0.3s ease',
                  animation: `energyLine 3s linear infinite ${hub.id * 0.6}s`,
                  strokeDashoffset: hoveredHub === hub.id ? 0 : undefined,
                }}
              />
            ))}
          </svg>

          {/* Center Core */}
          <div
            className="absolute z-10"
            style={{ left: `${centerHub.x}%`, top: `${centerHub.y}%`, transform: 'translate(-50%, -50%)' }}
          >
            <div className="relative">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background: 'radial-gradient(circle, hsla(24, 95%, 53%, 0.3), hsla(0, 72%, 51%, 0.1))',
                  border: '1px solid hsla(24, 95%, 53%, 0.4)',
                  boxShadow: '0 0 30px hsla(24, 95%, 53%, 0.4)',
                }}
              >
                <Activity size={24} className="text-primary" />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="font-orbitron text-[8px] text-primary tracking-widest uppercase">NEXUS CORE</span>
              </div>
            </div>
          </div>

          {/* Hub Orbs */}
          {hubs.map((hub) => (
            <motion.div
              key={hub.id}
              className="absolute z-20 cursor-pointer"
              style={{ left: `${hub.x}%`, top: `${hub.y}%`, transform: 'translate(-50%, -50%)' }}
              whileHover={{ scale: 1.2 }}
              onHoverStart={() => setHoveredHub(hub.id)}
              onHoverEnd={() => setHoveredHub(null)}
              onClick={() => setActiveHub(activeHub === hub.id ? null : hub.id)}
            >
              <div className="relative group">
                {/* Pulse Ring */}
                {(hoveredHub === hub.id || activeHub === hub.id) && (
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'transparent',
                      border: `1px solid ${hub.color}`,
                      animation: 'pulseRing 1.5s ease-out infinite',
                      transform: 'scale(1.5)',
                    }}
                  />
                )}
                {/* Orb */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{
                    background: `radial-gradient(circle, ${hub.color}88, ${hub.color}33)`,
                    border: `1px solid ${hub.color}88`,
                    boxShadow: `0 0 ${activeHub === hub.id ? 40 : 20}px ${hub.color}66`,
                    transition: 'box-shadow 0.3s ease',
                  }}
                >
                  <span className="font-orbitron text-[9px] font-bold text-white text-center leading-none px-1">
                    {hub.shortLabel}
                  </span>
                </div>
                {/* Label */}
                <div
                  className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap glass-panel-cyan rounded-lg px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ minWidth: '120px', textAlign: 'center' }}
                >
                  <span className="font-rajdhani text-[10px] text-foreground">{hub.label}</span>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Active Hub Companies */}
          <AnimatePresence>
            {activeHub !== null && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 z-30"
              >
                {hubs.find(h => h.id === activeHub)?.companies.map((company) => (
                  <motion.button
                    key={company}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => setSelectedCompany(company)}
                    className="glass-panel-cyan px-4 py-2 rounded-full font-rajdhani text-sm text-foreground hover:text-primary transition-colors cursor-pointer"
                    style={{ border: '1px solid hsla(24, 95%, 53%, 0.3)' }}
                    whileHover={{ scale: 1.05, borderColor: 'hsla(24, 95%, 53%, 0.7)' }}
                  >
                    {company}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Instruction */}
          {!activeHub && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
              <p className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">
                Click any hub to explore companies
              </p>
            </div>
          )}
        </motion.div>

        {/* All Companies Grid */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-2xl font-bold text-foreground mb-6"
          >
            Portfolio <span className="text-gradient-cyan">Companies</span>
          </motion.h2>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true, margin: "-100px" }}
          >
            {Object.keys(companiesData).map((company, i) => (
              <motion.button
                key={company}
                variants={staggerItem}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                onClick={() => setSelectedCompany(company)}
                className="glass-panel-cyan rounded-xl p-4 text-left group cursor-pointer hover:border-primary/50 transition-all hover-lift glow-on-scroll"
                whileHover={{ y: -8, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ border: '1px solid hsla(180, 85%, 55%, 0.2)' }}
              >
                <motion.div 
                  className="w-6 h-6 rounded-full bg-gradient-cyan mb-3 opacity-90"
                  whileHover={{ scale: 1.3, rotate: 180 }}
                  transition={{ duration: 0.6 }}
                />
                <p className="font-rajdhani text-sm font-600 text-foreground group-hover:text-primary transition-colors leading-snug">
                  {company}
                </p>
                <p className="font-inter text-xs text-muted-foreground mt-1">
                  {formatCurrency(companiesData[company].funding)} target
                </p>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Company Detail Panel */}
      <AnimatePresence>
        {selectedCompany && companiesData[selectedCompany] && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 cursor-pointer"
              style={{ background: 'rgba(14, 10, 10, 0.7)', backdropFilter: 'blur(4px)' }}
              onClick={() => setSelectedCompany(null)}
            />
            {/* Panel */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-lg overflow-y-auto"
              style={{
                background: 'rgba(26, 17, 17, 0.97)',
                backdropFilter: 'blur(30px)',
                borderLeft: '1px solid hsla(24, 95%, 53%, 0.3)',
                boxShadow: '-20px 0 60px hsla(0, 72%, 51%, 0.1)',
              }}
            >
              <div className="p-8">
                {/* Close */}
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between mb-8"
                >
                  <div>
                    <span className="font-rajdhani text-xs tracking-widest uppercase text-primary">Company Detail</span>
                    <h2 className="font-orbitron text-2xl font-bold text-foreground mt-1">{selectedCompany}</h2>
                  </div>
                  <motion.button
                    onClick={() => setSelectedCompany(null)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full glass-panel-cyan flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={18} />
                  </motion.button>
                </motion.div>

                {/* Overview */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-panel-cyan rounded-xl p-5 mb-5"
                >
                  <p className="font-inter text-sm text-muted-foreground leading-relaxed">
                    {companiesData[selectedCompany].overview}
                  </p>
                </motion.div>

                {/* Metrics Row */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="grid grid-cols-2 gap-4 mb-5"
                >
                  {/* Funding */}
                  <motion.div 
                    className="glass-panel-cyan rounded-xl p-5 text-center group cursor-pointer"
                    whileHover={{ y: -4, scale: 1.05 }}
                  >
                    <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Funding Required</span>
                    <motion.div 
                      className="font-orbitron text-2xl font-bold text-gradient-cyan"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <AnimatedCounter target={companiesData[selectedCompany].funding} prefix="$" />
                    </motion.div>
                  </motion.div>
                  {/* Equity */}
                  <motion.div 
                    className="glass-panel-cyan rounded-xl p-5 text-center group cursor-pointer"
                    whileHover={{ y: -4, scale: 1.05 }}
                  >
                    <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-2">Equity Offered</span>
                    <div className="relative w-16 h-16 mx-auto">
                      <motion.svg 
                        className="w-16 h-16 -rotate-90" 
                        viewBox="0 0 64 64"
                        animate={{ rotate: -90 }}
                      >
                        <circle cx="32" cy="32" r="26" fill="none" stroke="hsla(24,95%,53%,0.15)" strokeWidth="6" />
                        <motion.circle
                          cx="32" cy="32" r="26" fill="none"
                          stroke="url(#progressGrad)" strokeWidth="6"
                          strokeDasharray={`${2 * Math.PI * 26}`}
                          strokeDashoffset={`${2 * Math.PI * 26 * (1 - companiesData[selectedCompany].equity / 100)}`}
                          strokeLinecap="round"
                          animate={{ strokeDashoffset: 0 }}
                          transition={{ duration: 1.5, delay: 0.3 }}
                        />
                        <defs>
                          <linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#DC2626" /><stop offset="100%" stopColor="#F97316" />
                          </linearGradient>
                        </defs>
                      </motion.svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-orbitron text-sm font-bold text-primary">{companiesData[selectedCompany].equity}%</span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Market & Revenue */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-3 mb-5"
                >
                  <motion.div 
                    className="glass-panel-cyan rounded-xl p-4 group cursor-pointer"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Target size={14} className="text-primary" />
                      <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Market Opportunity</span>
                    </div>
                    <p className="font-inter text-sm text-foreground">{companiesData[selectedCompany].market}</p>
                  </motion.div>
                  <motion.div 
                    className="glass-panel-cyan rounded-xl p-4 group cursor-pointer"
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <BarChart3 size={14} className="text-primary" />
                      <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Revenue Model</span>
                    </div>
                    <p className="font-inter text-sm text-foreground">{companiesData[selectedCompany].revenue}</p>
                  </motion.div>
                </motion.div>

                {/* Risk Indicator */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-panel-cyan rounded-xl p-4 mb-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Risk Indicator</span>
                    <span className="font-rajdhani text-sm font-bold text-primary">{companiesData[selectedCompany].risk}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: 'hsla(24,95%,53%,0.15)' }}>
                    <motion.div
                      className="h-2 rounded-full"
                      style={{ background: 'linear-gradient(90deg, #10b981, #F97316, #DC2626)' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${companiesData[selectedCompany].risk}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </motion.div>

                {/* Growth Chart */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="glass-panel-cyan rounded-xl p-4 mb-6"
                >
                  <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground block mb-3">Growth Projection</span>
                  <ResponsiveContainer width="100%" height={120}>
                    <LineChart data={companiesData[selectedCompany].growth}>
                      <XAxis dataKey="month" tick={{ fill: '#666', fontSize: 10, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} />
                      <YAxis hide />
                      <Tooltip
                        contentStyle={{ background: 'rgba(26,17,17,0.9)', border: '1px solid hsla(24,95%,53%,0.3)', borderRadius: '8px', fontFamily: 'Rajdhani' }}
                        labelStyle={{ color: '#F97316' }}
                        itemStyle={{ color: '#FB923C' }}
                      />
                      <Line type="monotone" dataKey="value" stroke="#F97316" strokeWidth={2} dot={{ fill: '#F97316', r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </motion.div>

                {/* Action Buttons */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col gap-3"
                >
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-cyan w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white flex items-center justify-center gap-2"
                  >
                    <span>Invest Now</span>
                    <ArrowRight size={16} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-cyan-outline w-full py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Download size={14} />
                    Download Pitch Deck
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InvestPage;
