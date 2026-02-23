import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Users, ChevronRight, X } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { staggerContainer, staggerItem, slideUp, pulse } from '@/animations/variants';

const events = [
  {
    id: 1,
    title: 'Global Investors Summit & Trade Expo 2026/27',
    location: 'Dubai, UAE',
    date: 'March 15–17, 2027',
    attendees: '2,400+',
    category: 'Summit',
    description: 'The flagship annual gathering of global investors, fund managers, and venture founders. Three days of high-impact sessions, exclusive deal rooms, and networking with the world\'s most influential capital allocators.',
    highlights: ['200+ VC/PE Speakers', 'Private Deal Rooms', 'Gala Dinner', 'Exhibition Floor'],
    color: '#F97316',
  },
  {
    id: 2,
    title: 'Private Equity Roundtable 2026',
    location: 'Singapore',
    date: 'June 8–9, 2026',
    attendees: '450',
    category: 'Roundtable',
    description: 'An intimate invite-only gathering of Southeast Asia\'s most active private equity players. Deep-dive sessions on deal structuring, emerging market exits, and LP/GP alignment.',
    highlights: ['Invite Only', 'Deal Structuring Workshops', 'LP/GP Panels', 'Private Dinners'],
    color: '#DC2626',
  },
  {
    id: 3,
    title: 'Healthcare Investment Forum',
    location: 'Mumbai, India',
    date: 'September 22, 2026',
    attendees: '800+',
    category: 'Forum',
    description: 'Asia\'s premier healthcare and biotech investment forum connecting innovation-stage companies with growth capital. Covers longevity, diagnostics, MedTech, and health tourism.',
    highlights: ['MedTech Showcase', 'Longevity Track', 'Startup Pitches', 'Regulatory Insights'],
    color: '#FB923C',
  },
  {
    id: 4,
    title: 'Sustainable Tourism Expo',
    location: 'Bali, Indonesia',
    date: 'November 10–12, 2026',
    attendees: '1,200+',
    category: 'Expo',
    description: 'A world-class platform for sustainable and eco-tourism investment opportunities. Features impact metrics, ESG-aligned portfolios, and indigenous community venture partnerships.',
    highlights: ['ESG Impact Track', 'Eco Lodge Tours', 'Cultural Workshops', 'Impact Investing Panel'],
    color: '#F97316',
  },
  {
    id: 5,
    title: 'Luxury & Lifestyle Investment Meet',
    location: 'Monaco',
    date: 'September 5, 2026',
    attendees: '300',
    category: 'Exclusive',
    description: 'By invitation only. The most exclusive gathering of UHNWI and luxury sector investors on the French Riviera. Private yacht sessions, curated networking, and bespoke concierge investment opportunities.',
    highlights: ['Yacht Networking', 'Invite Only', 'Private Dinners', 'Art & Luxury Showcase'],
    color: '#DC2626',
  },
];

const EventsPage = () => {
  const [activeEvent, setActiveEvent] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen pt-16" style={{ background: '#0E0A0A' }}>
      <EmberParticles />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span variants={staggerItem} className="font-rajdhani tracking-widest uppercase text-sm inline-block px-4 py-2 rounded-full" style={{ background: 'hsla(220, 85%, 55%, 0.1)', color: 'hsl(220, 85%, 65%)' }}>📅 Live Events & Summits</motion.span>
          <motion.h1 variants={staggerItem} className="font-orbitron text-4xl md:text-6xl font-bold text-foreground mt-6 mb-4">
            Energy <span className="text-gradient-sapphire">Timeline</span>
          </motion.h1>
          <motion.p variants={staggerItem} className="font-inter text-muted-foreground max-w-xl mx-auto text-lg">
            Global investment gatherings where capital meets vision. Secure your seat at the most exclusive tables.
          </motion.p>
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative mb-20">
          {/* Timeline Line */}
          <div className="relative h-2 rounded-full mx-8 mb-16"
            style={{ background: 'linear-gradient(90deg, #DC2626, #F97316, #FB923C, #F97316, #DC2626)' }}>
            <div className="absolute inset-0 rounded-full blur-sm opacity-60"
              style={{ background: 'linear-gradient(90deg, #DC2626, #F97316, #FB923C, #F97316, #DC2626)' }} />
          </div>

          {/* Event Nodes on Timeline */}
          <div className="grid grid-cols-5 gap-2 -mt-28">
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center"
              >
                {/* Node */}
                <div className="relative mb-4 mt-16">
                  <motion.button
                    onClick={() => setActiveEvent(activeEvent === event.id ? null : event.id)}
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
                    style={{
                      background: `radial-gradient(circle, ${event.color}66, ${event.color}22)`,
                      border: `2px solid ${event.color}`,
                      boxShadow: `0 0 20px ${event.color}55`,
                    }}
                    animate={{
                      boxShadow: activeEvent === event.id
                        ? [`0 0 30px ${event.color}88`, `0 0 50px ${event.color}cc`]
                        : [`0 0 15px ${event.color}44`, `0 0 25px ${event.color}66`],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
                  >
                    <span className="font-orbitron text-xs font-bold text-white">{i + 1}</span>
                  </motion.button>
                </div>

                {/* Event Card */}
                <motion.div
                  className="glass-panel-sapphire rounded-xl p-4 text-center cursor-pointer w-full"
                  style={{ border: `1px solid ${event.color}33` }}
                  whileHover={{ y: -4, borderColor: `${event.color}66` }}
                  onClick={() => setActiveEvent(activeEvent === event.id ? null : event.id)}
                >
                  <span className="font-rajdhani text-[10px] tracking-widest uppercase mb-1 block"
                    style={{ color: event.color }}>{event.category}</span>
                  <h3 className="font-rajdhani text-sm font-bold text-foreground mb-2 leading-snug">{event.title}</h3>
                  <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                    <MapPin size={10} /><span className="font-inter text-[10px]">{event.location}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 text-muted-foreground">
                    <Calendar size={10} /><span className="font-inter text-[10px]">{event.date}</span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile / Expanded List */}
        <div className="space-y-4 md:mt-0">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Event Row */}
              <motion.button
                onClick={() => setActiveEvent(activeEvent === event.id ? null : event.id)}
                className="w-full glass-panel-sapphire rounded-xl p-5 flex items-center gap-5 text-left group cursor-pointer"
                style={{ border: `1px solid ${activeEvent === event.id ? event.color + '55' : 'hsla(220,85%,55%,0.12)'}` }}
                whileHover={{ borderColor: `${event.color}44` }}
              >
                {/* Node */}
                <div
                  className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-orbitron text-sm font-bold text-white"
                  style={{
                    background: `radial-gradient(circle, ${event.color}66, ${event.color}22)`,
                    border: `2px solid ${event.color}`,
                    boxShadow: `0 0 15px ${event.color}44`,
                    animation: 'timeline-glow 2s ease-in-out infinite',
                  }}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-rajdhani text-[10px] tracking-widest uppercase" style={{ color: event.color }}>
                      {event.category}
                    </span>
                  </div>
                  <h3 className="font-rajdhani text-base font-bold text-foreground leading-snug mb-1">{event.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin size={11} /><span className="font-inter text-xs">{event.location}</span></div>
                    <div className="flex items-center gap-1"><Calendar size={11} /><span className="font-inter text-xs">{event.date}</span></div>
                    <div className="flex items-center gap-1"><Users size={11} /><span className="font-inter text-xs">{event.attendees}</span></div>
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  className="text-muted-foreground flex-shrink-0 transition-transform"
                  style={{ transform: activeEvent === event.id ? 'rotate(90deg)' : 'rotate(0deg)' }}
                />
              </motion.button>

              {/* Expanded Detail */}
              <AnimatePresence>
                {activeEvent === event.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div
                      className="glass-panel-sapphire rounded-xl p-6 mt-2 ml-0 md:ml-17"
                      style={{ border: `1px solid ${event.color}33` }}
                    >
                      <p className="font-inter text-sm text-muted-foreground mb-5 leading-relaxed">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {event.highlights.map(h => (
                          <span
                            key={h}
                            className="px-3 py-1 rounded-full font-rajdhani text-xs tracking-wide"
                            style={{
                              background: `${event.color}15`,
                              border: `1px solid ${event.color}33`,
                              color: event.color,
                            }}
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          className="btn-sapphire flex-1 py-3 rounded-xl font-rajdhani tracking-widest uppercase text-white text-sm"
                        >
                          <span>Register Now</span>
                        </button>
                        <button className="btn-sapphire-outline flex-1 py-3 rounded-xl text-sm">
                          Learn More
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventsPage;
