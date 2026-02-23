import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Bell, ChevronRight, ArrowUpRight } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { staggerContainer, staggerItem, stickyReveal, imageZoom, scrollSnap } from '@/animations/variants';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const useCounter = (target: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const steps = 60;
    const inc = target / steps;
    let curr = 0;
    const t = setInterval(() => {
      curr += inc;
      if (curr >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(curr));
    }, duration / steps);
    return () => clearInterval(t);
  }, [target, duration]);
  return count;
};

const portfolioData = [
  { month: 'Jan', value: 420000 }, { month: 'Feb', value: 480000 }, { month: 'Mar', value: 455000 },
  { month: 'Apr', value: 620000 }, { month: 'May', value: 710000 }, { month: 'Jun', value: 780000 },
  { month: 'Jul', value: 820000 }, { month: 'Aug', value: 900000 }, { month: 'Sep', value: 1050000 },
  { month: 'Oct', value: 1120000 }, { month: 'Nov', value: 1280000 }, { month: 'Dec', value: 1420000 },
];

const activity = [
  { action: 'Invested in VitaNova Biotech', amount: '+$250,000', time: '2h ago', up: true },
  { action: 'Dividends received – AuraWell', amount: '+$12,400', time: '1d ago', up: true },
  { action: 'Pitch deck viewed – EcoSphere', amount: '', time: '2d ago', up: null },
  { action: 'Event registered – Dubai Summit', amount: '', time: '3d ago', up: null },
  { action: 'Portfolio update – NeuroPulse AI', amount: '+18.4%', time: '5d ago', up: true },
];

const savedVentures = [
  { name: 'CapitalBridge Advisory', sector: 'Strategic Business', funding: '$9M', equity: '14%' },
  { name: 'Heritage Trails Global', sector: 'Eco Tourism', funding: '$3M', equity: '30%' },
  { name: 'AeroElite Aviation', sector: 'Lifestyle', funding: '$15M', equity: '10%' },
];

const ProfilePage = () => {
  const totalValue = useCounter(1420000);
  const roi = useCounter(238);
  const ventures = useCounter(7);

  const roiData = [{ value: 78 }];

  return (
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-6 mb-12">
          <div className="relative">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center font-orbitron text-2xl font-bold text-white"
              style={{
                background: 'linear-gradient(135deg, #DC2626, #F97316)',
                boxShadow: '0 0 30px hsla(24, 95%, 53%, 0.4)',
              }}
            >
              HC
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-background" />
          </div>
          <div>
            <h1 className="font-orbitron text-3xl font-bold text-foreground">Control Core</h1>
            <p className="font-rajdhani text-muted-foreground tracking-widest uppercase text-sm mt-1">Platinum Investor · Since 2023</p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-3">
            <button className="glass-panel-rose px-4 py-2 rounded-lg font-rajdhani text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
              <Bell size={14} /> Alerts
            </button>
            <button className="btn-rose px-5 py-2 rounded-lg font-rajdhani text-sm tracking-widest uppercase text-white">
              <span>New Investment</span>
            </button>
          </div>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8"
        >
          {/* ROI Chart */}
          <motion.div
            variants={staggerItem}
            className="glass-panel-rose rounded-2xl p-6 flex flex-col items-center group hover:scale-105 transition-transform"
          >
            <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground mb-3">Portfolio ROI</span>
            <motion.div 
              className="relative w-36 h-36"
              whileHover={{ scale: 1.05 }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={roiData} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar dataKey="value" cornerRadius={10} fill="url(#roiGrad)" background={{ fill: 'hsla(24,95%,53%,0.08)' }} />
                  <defs>
                    <linearGradient id="roiGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#DC2626" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.span 
                  className="font-orbitron text-2xl font-bold text-gradient-fire"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {roi}%
                </motion.span>
                <span className="font-rajdhani text-xs text-muted-foreground">Avg. ROI</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Total Value */}
          <motion.div
            variants={staggerItem}
            className="glass-panel-rose rounded-2xl p-6 flex flex-col justify-between group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
          >
            <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Total Portfolio Value</span>
            <motion.div whileHover={{ scale: 1.05 }}>
              <motion.div 
                className="font-orbitron text-4xl font-bold text-gradient-fire mb-1"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ${(totalValue / 1_000_000).toFixed(2)}M
              </motion.div>
              <motion.div 
                className="flex items-center gap-1 text-emerald-400"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ArrowUpRight size={14} />
                <span className="font-rajdhani text-sm">+32.4% YTD</span>
              </motion.div>
            </motion.div>
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border/50">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <div className="font-orbitron text-xl font-bold text-foreground">{ventures}</div>
                <div className="font-rajdhani text-xs text-muted-foreground uppercase tracking-wide">Active Ventures</div>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                <div className="font-orbitron text-xl font-bold text-foreground">3</div>
                <div className="font-rajdhani text-xs text-muted-foreground uppercase tracking-wide">Events Booked</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Membership */}
          <motion.div
            variants={staggerItem}
            className="tier-platinum glass-panel-rose rounded-2xl p-6 flex flex-col justify-between group hover:scale-105 transition-transform"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Membership</span>
              <motion.span
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="px-3 py-1 rounded-full font-rajdhani text-xs tracking-widest uppercase font-bold inline-block"
                style={{ background: 'hsla(24,95%,53%,0.15)', color: '#F97316', border: '1px solid hsla(24,95%,53%,0.4)' }}
              >
                Platinum
              </motion.span>
            </div>
            <div>
              <div className="font-orbitron text-lg font-bold text-foreground mb-1">Full Access Active</div>
              <p className="font-inter text-xs text-muted-foreground mb-4">Unlimited deal access · Priority events · Concierge support</p>
              <div className="h-1.5 rounded-full" style={{ background: 'hsla(24,95%,53%,0.15)' }}>
                <motion.div 
                  className="h-1.5 rounded-full w-3/4" 
                  style={{ background: 'linear-gradient(90deg, #DC2626, #F97316)' }}
                  animate={{ width: ['0%', '75%'] }}
                  transition={{ duration: 2 }}
                />
              </div>
              <p className="font-inter text-xs text-muted-foreground mt-2">Renews in 187 days</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Portfolio Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-panel-rose rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-orbitron text-lg font-bold text-foreground">Portfolio Growth</h2>
              <p className="font-rajdhani text-xs text-muted-foreground uppercase tracking-widest mt-1">12-Month Performance</p>
            </div>
            <div className="flex gap-2">
              {['1M', '3M', '6M', '1Y'].map((t) => (
                <button key={t} className={`px-3 py-1 rounded-lg font-rajdhani text-xs transition-all ${t === '1Y' ? 'bg-primary/20 text-primary border border-primary/40' : 'text-muted-foreground hover:text-foreground'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={portfolioData}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F97316" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#F97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="hsla(24,95%,53%,0.2)" />
              <YAxis stroke="hsla(24,95%,53%,0.2)" />
              <Tooltip contentStyle={{ background: 'hsla(24,95%,53%,0.1)', border: '1px solid hsla(24,95%,53%,0.3)', borderRadius: '8px', color: '#F97316' }} />
              <Area type="monotone" dataKey="value" stroke="#F97316" fill="url(#areaGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="glass-panel-rose rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Activity size={16} className="text-primary" />
              <h2 className="font-orbitron text-sm font-bold text-foreground uppercase tracking-widest">Recent Activity</h2>
            </div>
            <div className="space-y-4">
              {activity.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}  
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 py-3 border-b border-border/30 last:border-none group cursor-pointer hover-lift"
                >
                  <motion.div 
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    whileHover={{ scale: 1.5 }}
                    style={{ background: item.up ? '#10b981' : '#F97316' }} 
                  />
                  <div className="flex-1">
                    <p className="font-inter text-sm text-foreground group-hover:text-primary transition-colors">{item.action}</p>
                    <p className="font-rajdhani text-xs text-muted-foreground uppercase tracking-wide mt-0.5">{item.time}</p>
                  </div>
                  {item.amount && (
                    <motion.span 
                      className="font-rajdhani font-bold text-sm"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                      style={{ color: item.up ? '#10b981' : '#F97316' }}
                    >
                      {item.amount}
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Saved Ventures */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="glass-panel-rose rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Activity size={16} className="text-primary" />
              <h2 className="font-orbitron text-sm font-bold text-foreground uppercase tracking-widest">Saved Ventures</h2>
            </div>
            <div className="space-y-3">
              {savedVentures.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ x: 4, scale: 1.02 }}
                  className="flex items-center gap-4 p-4 rounded-xl cursor-pointer group transition-all"
                  style={{ background: 'hsla(24,95%,53%,0.04)', border: '1px solid hsla(24,95%,53%,0.1)' }}
                >
                  <motion.div 
                    className="w-9 h-9 rounded-full bg-gradient-fire flex-shrink-0 opacity-80"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="flex-1">
                    <p className="font-rajdhani text-sm font-bold text-foreground group-hover:text-primary transition-colors">{v.name}</p>
                    <p className="font-inter text-xs text-muted-foreground">{v.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-orbitron text-xs font-bold text-primary">{v.funding}</p>
                    <p className="font-rajdhani text-xs text-muted-foreground">{v.equity} equity</p>
                  </div>
                  <motion.div whileHover={{ x: 4 }}>
                    <ChevronRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
