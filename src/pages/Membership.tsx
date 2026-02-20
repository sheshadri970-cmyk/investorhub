import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Zap, Star, Crown, ChevronDown } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';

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
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <span className="font-rajdhani text-primary tracking-widest uppercase text-sm">Membership Tiers</span>
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-3 mb-4">
            Energy <span className="text-gradient-fire">Tiers</span>
          </h1>
          <p className="font-inter text-muted-foreground max-w-xl mx-auto">
            Choose your level of engagement. Every tier unlocks a more powerful investment experience.
          </p>
        </motion.div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className={`relative glass-panel-warm rounded-2xl p-8 flex flex-col ${tier.id === 'platinum' ? 'tier-platinum' : tier.id === 'gold' ? 'tier-gold' : 'tier-silver'}`}
            >
              {/* Popular Badge */}
              {tier.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-rajdhani text-xs tracking-widest uppercase text-white font-bold"
                  style={{ background: 'linear-gradient(90deg, #DC2626, #F97316)' }}
                >
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: `${tier.color}22`,
                  border: `1px solid ${tier.color}44`,
                  boxShadow: `0 0 20px ${tier.color}33`,
                }}
              >
                <tier.icon size={26} style={{ color: tier.color }} />
              </div>

              {/* Name & Price */}
              <div className="mb-2">
                <h2 className="font-orbitron text-xl font-bold text-foreground">{tier.name}</h2>
                <p className="font-rajdhani text-sm tracking-wide" style={{ color: tier.color }}>{tier.tagline}</p>
              </div>
              <div className="mb-6 pb-6 border-b border-border/40">
                <span className="font-orbitron text-4xl font-bold text-foreground">{tier.price}</span>
                <span className="font-rajdhani text-sm text-muted-foreground ml-2">{tier.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check size={14} style={{ color: tier.color, flexShrink: 0 }} />
                    <span className="font-inter text-sm text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {tier.id === 'platinum' ? (
                <button
                  className="btn-fire w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white text-sm"
                >
                  <span>{tier.cta}</span>
                </button>
              ) : (
                <button
                  className="btn-fire-outline w-full py-4 rounded-xl font-rajdhani tracking-widest uppercase text-sm"
                  style={{ borderColor: `${tier.color}55`, color: tier.color }}
                >
                  {tier.cta}
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Comparison Table Toggle */}
        <div className="text-center mb-6">
          <button
            onClick={() => setShowTable(!showTable)}
            className="inline-flex items-center gap-2 font-rajdhani text-sm tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
          >
            Compare All Features
            <motion.div animate={{ rotate: showTable ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={16} />
            </motion.div>
          </button>
        </div>

        <AnimatePresence>
          {showTable && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="glass-panel-warm rounded-2xl overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr style={{ borderBottom: '1px solid hsla(24,95%,53%,0.15)' }}>
                      <th className="text-left p-5 font-rajdhani text-xs tracking-widest uppercase text-muted-foreground">Feature</th>
                      {tiers.map(t => (
                        <th key={t.id} className="p-5 text-center">
                          <span className="font-orbitron text-sm font-bold" style={{ color: t.color }}>{t.name}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableFeatures.map((row, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="border-b border-border/20 last:border-none"
                        style={{ background: i % 2 === 0 ? 'transparent' : 'hsla(24,95%,53%,0.02)' }}
                      >
                        <td className="p-5 font-inter text-sm text-foreground/80">{row.label}</td>
                        <td className="p-5 text-center font-rajdhani text-sm" style={{ color: '#9CA3AF' }}>
                          {row.silver === '—' ? <span className="text-border">—</span> : row.silver}
                        </td>
                        <td className="p-5 text-center font-rajdhani text-sm" style={{ color: '#EAB308' }}>
                          {row.gold === '—' ? <span className="text-border">—</span> : row.gold}
                        </td>
                        <td className="p-5 text-center font-rajdhani text-sm font-bold" style={{ color: '#F97316' }}>
                          {row.platinum === '—' ? <span className="text-border">—</span> : row.platinum}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MembershipPage;
