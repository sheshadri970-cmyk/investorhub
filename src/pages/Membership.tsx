import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer, slideInLeft, slideInRight, scaleIn, float, glowPulse, bounceEnter, featureStagger } from "../animations/variants";
import { Check, Zap, Star, Crown, ChevronDown } from "lucide-react";
import EmberParticles from "@/components/EmberParticles";


const tiers = [
  {
    id: 'silver',
    name: 'Silver',
    icon: Star,
    price: '$4,999',
    period: 'per year',
    tagline: 'Access the Network',
    color: '#9CA3AF',
    glowColor: 'hsla(0, 0%, 70%, 0.15)',
    features: [
      'Access to 3 investment sectors',
      'Monthly investor newsletter',
      'Event early bird access',
      'Community forum access',
      'Basic portfolio tracking',
      '2 venture introductions/year',
    ],
    cta: 'Start Silver',
  },
  {
    id: 'gold',
    name: 'Gold',
    icon: Zap,
    price: '$14,999',
    period: 'per year',
    tagline: 'Ignite Your Portfolio',
    color: '#EAB308',
    glowColor: 'hsla(38, 90%, 55%, 0.2)',
    popular: true,
    features: [
      'Full access to all 5 sectors',
      'Priority deal flow notifications',
      'Exclusive roundtable invitations',
      'Dedicated investment advisor',
      'Advanced portfolio analytics',
      '10 venture introductions/year',
      'Event VIP access',
      'Due diligence reports',
    ],
    cta: 'Go Gold',
  },
  {
    id: 'platinum',
    name: 'Platinum',
    icon: Crown,
    price: '$49,999',
    period: 'per year',
    tagline: 'Command the Nexus',
    color: '#F97316',
    glowColor: 'hsla(24, 95%, 53%, 0.25)',
    features: [
      'Everything in Gold',
      'Co-investment opportunities',
      'Direct founder access',
      'Private deal room access',
      'Bespoke investment strategy',
      'Unlimited venture introductions',
      'Platinum event concierge',
      'Board observer rights (select)',
      'Emergency fund manager access',
      'Annual strategy retreat',
    ],
    cta: 'Go Platinum',
  },
];

const tableFeatures = [
  { label: 'Investment Sectors', silver: '3', gold: '5', platinum: '5' },
  { label: 'Venture Introductions', silver: '2/yr', gold: '10/yr', platinum: 'Unlimited' },
  { label: 'Event Access', silver: 'Early Bird', gold: 'VIP', platinum: 'Concierge' },
  { label: 'Advisor Support', silver: '—', gold: '✓', platinum: '✓' },
  { label: 'Co-Investment', silver: '—', gold: '—', platinum: '✓' },
  { label: 'Deal Room Access', silver: '—', gold: '—', platinum: '✓' },
  { label: 'Due Diligence Reports', silver: '—', gold: '✓', platinum: '✓' },
  { label: 'Board Observer Rights', silver: '—', gold: '—', platinum: 'Select' },
];

const MembershipPage = () => {
  const [showTable, setShowTable] = useState(false);

  return (
    <div className="relative min-h-screen pt-16 overflow-hidden" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span 
            variants={fadeUp}
            className="font-rajdhani text-primary tracking-widest uppercase text-sm inline-block px-4 py-2 bg-primary/10 rounded-full"
          >
            ✨ Membership Tiers
          </motion.span>
          <motion.h1 
            variants={bounceEnter}
            className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-6 mb-4"
          >
            Energy <span className="text-gradient-fire">Tiers</span>
          </motion.h1>
          <motion.p 
            variants={fadeUp}
            className="font-inter text-muted-foreground max-w-xl mx-auto text-lg"
          >
            Choose your level of engagement. Every tier unlocks a more powerful investment experience.
          </motion.p>
        </motion.div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial="hidden"
              animate="visible"
              variants={
                i === 0 ? slideInLeft : i === 2 ? slideInRight : scaleIn
              }
              transition={{ delay: i * 0.1 }}
              whileHover={{
                y: -12,
                scale: 1.05,
                boxShadow: i === 1 
                  ? "0px 40px 60px rgba(249, 115, 22, 0.4), 0 0 40px rgba(249, 115, 22, 0.3)"
                  : "0px 25px 50px rgba(0,0,0,0.35)",
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className={`relative glass-panel-warm rounded-2xl p-8 flex flex-col group ${tier.id === 'platinum' ? 'tier-platinum' : tier.id === 'gold' ? 'tier-gold' : 'tier-silver'}`}
            >
              {/* Popular Badge with floating animation */}
              {tier.popular && (
                <motion.div
                  animate={float.animate}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-rajdhani text-xs tracking-widest uppercase text-white font-bold shadow-lg"
                  style={{ background: 'linear-gradient(90deg, #DC2626, #F97316)' }}
                >
                  🚀 Most Popular
                </motion.div>
              )}

              {/* Icon with rotation animation */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:animate-pulse"
                style={{
                  background: `${tier.color}22`,
                  border: `1px solid ${tier.color}44`,
                  boxShadow: `0 0 20px ${tier.color}33`,
                }}
              >
                <tier.icon size={26} style={{ color: tier.color }} />
              </motion.div>

              {/* Name & Price */}
              <div className="mb-2">
                <motion.h2 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-orbitron text-xl font-bold text-foreground"
                >
                  {tier.name}
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="font-rajdhani text-sm tracking-wide" 
                  style={{ color: tier.color }}
                >
                  {tier.tagline}
                </motion.p>
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mb-6 pb-6 border-b border-border/40 group-hover:border-border/60 transition-colors"
              >
                <span className="font-orbitron text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="font-rajdhani text-sm text-muted-foreground ml-2">{tier.period}</span>
              </motion.div>

              {/* Features with stagger animation */}
              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map((f, idx) => (
                  <motion.li 
                    key={f} 
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 group/item"
                  >
                    <motion.div
                      whileHover={{ scale: 1.3, rotate: 360 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Check size={14} style={{ color: tier.color, flexShrink: 0 }} />
                    </motion.div>
                    <span className="font-inter text-sm text-foreground/80 group-hover/item:text-foreground transition-colors">{f}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA with enhanced hover */}
              {tier.id === 'platinum' ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-fire w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white text-sm shadow-lg hover:shadow-xl transition-shadow"
                >
                  <span>{tier.cta}</span>
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05, borderColor: tier.color }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-fire-outline w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-sm transition-all"
                  style={{ borderColor: `${tier.color}55`, color: tier.color }}
                >
                  {tier.cta}
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Comparison Table Toggle */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mb-6"
        >
          <motion.button
            onClick={() => setShowTable(!showTable)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 font-rajdhani text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="group-hover:font-bold transition-all">📊 Compare All Features</span>
            <motion.div animate={{ rotate: showTable ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={16} />
            </motion.div>
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {showTable && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -20 }}
              animate={{ height: 'auto', opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <motion.div 
                className="glass-panel-warm rounded-2xl overflow-hidden"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <table className="w-full">
                  <thead>
                    <motion.tr 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      style={{ borderBottom: '1px solid hsla(24,95%,53%,0.15)' }}
                    >
                      <th className="text-left p-5 font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Feature</th>
                      {tiers.map(t => (
                        <th key={t.id} className="p-5 text-center">
                          <motion.span 
                            className="font-orbitron text-sm font-bold inline-block" 
                            style={{ color: t.color }}
                            whileHover={{ scale: 1.1 }}
                          >
                            {t.name}
                          </motion.span>
                        </th>
                      ))}
                    </motion.tr>
                  </thead>
                  <tbody>
                    {tableFeatures.map((row, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.04 }}
                        whileHover={{ backgroundColor: 'hsla(24,95%,53%,0.1)', paddingTop: 8, paddingBottom: 8 }}
                        className="border-b border-border/20 last:border-none"
                        style={{ background: i % 2 === 0 ? 'transparent' : 'hsla(24,95%,53%,0.02)' }}
                      >
                        <td className="p-5 font-inter text-sm text-foreground/80 font-semibold group hover:text-foreground transition-colors">
                          {row.label}
                        </td>
                        <motion.td 
                          className="p-5 text-center font-rajdhani text-sm" 
                          style={{ color: '#9CA3AF' }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {row.silver === '—' ? <span className="text-border">—</span> : <span className="font-bold">{row.silver}</span>}
                        </motion.td>
                        <motion.td 
                          className="p-5 text-center font-rajdhani text-sm" 
                          style={{ color: '#EAB308' }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {row.gold === '—' ? <span className="text-border">—</span> : <span className="font-bold">{row.gold}</span>}
                        </motion.td>
                        <motion.td 
                          className="p-5 text-center font-rajdhani text-sm font-bold" 
                          style={{ color: '#F97316' }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {row.platinum === '—' ? <span className="text-border">—</span> : <span className="font-bold">{row.platinum}</span>}
                        </motion.td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            </motion.div>
            
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MembershipPage;
