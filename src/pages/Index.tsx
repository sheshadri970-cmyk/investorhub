import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Globe, Zap, Shield, ChevronDown } from 'lucide-react';
import EmberParticles from '@/components/EmberParticles';
import { staggerContainer, staggerItem, slideUp, bounceEnter, cardHover, imageZoom, blurReveal, parallaxScroll, stickyReveal } from '@/animations/variants';
import heroBg from '@/assets/hero-bg.jpg';

const stats = [
  { value: '$2.4B', label: 'Capital Deployed' },
  { value: '180+', label: 'Global Partners' },
  { value: '94%', label: 'ROI Success Rate' },
  { value: '42', label: 'Countries Reached' },
];

const sectors = [
  { icon: TrendingUp, label: 'Health & Longevity', desc: 'Biotech & Medical Innovation' },
  { icon: Globe, label: 'Eco Tourism', desc: 'Sustainable Cultural Ventures' },
  { icon: Zap, label: 'Strategic Business', desc: 'Investor & Advisory Services' },
  { icon: Shield, label: 'Concierge Lifestyle', desc: 'Elite Luxury Services' },
];

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: '#0E0A0A' }}>
      <EmberParticles />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Animated Fire Gradient Background */}
        <motion.div
          className="absolute inset-0 z-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            background: 'radial-gradient(ellipse at 50% 60%, hsla(24, 95%, 53%, 0.08) 0%, transparent 60%), linear-gradient(180deg, transparent 40%, #0E0A0A 100%)',
            backgroundSize: '200% 200%',
          }}
        />

        {/* Moving Fire Glow Layer 1 */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none"
          animate={{
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            background: 'radial-gradient(ellipse at 40% 50%, hsla(24, 95%, 53%, 0.2) 0%, transparent 70%)',
          }}
        />

        {/* Moving Fire Glow Layer 2 */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none"
          animate={{
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          style={{
            background: 'radial-gradient(ellipse at 60% 70%, hsla(0, 72%, 51%, 0.15) 0%, transparent 65%)',
          }}
        />

        {/* Animated Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
          <motion.div
            className="w-[600px] h-[600px] rounded-full opacity-10"
            style={{
              border: '1px solid hsl(24, 95%, 53%)',
              animation: 'pulseRing 4s ease-out infinite',
            }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-15"
            style={{
              border: '1px solid hsl(24, 95%, 53%)',
              animation: 'pulseRing 4s ease-out infinite 1s',
            }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          />
        </div>

        {/* Content */}
        <motion.div 
          className="relative z-10 max-w-5xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div
            variants={staggerItem}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass-panel-warm"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-rajdhani text-sm tracking-widest uppercase text-primary">
              Capital · Innovation · Momentum
            </span>
          </motion.div>

          <motion.div className="mb-6">
            <motion.div
              className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              Ignite the
            </motion.div>
            <motion.div
              className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-bold text-gradient-fire leading-tight"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              Future of
            </motion.div>
            <motion.div
              className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            >
              Investment
            </motion.div>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="font-rajdhani text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto tracking-wide"
          >
            Where capital fuels global innovation. Enter the Nexus.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/invest">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-fire px-8 py-4 rounded-lg text-base font-rajdhani font-600 tracking-widest uppercase text-white flex items-center gap-2 group"
              >
                <span>Explore the Network</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/launch">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-fire-outline px-8 py-4 rounded-lg text-base"
              >
                Launch a Venture
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-rajdhani text-xs tracking-widest uppercase">Scroll to Explore</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown size={16} className="text-primary" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 py-12 border-y border-border/50" style={{ background: 'rgba(26, 17, 17, 0.8)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true, margin: "-50px" }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="text-center group hover-lift cursor-pointer"
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 20, opacity: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <motion.div 
                  className="font-orbitron text-3xl md:text-4xl font-bold text-gradient-fire mb-1"
                  whileHover={{ scale: 1.15, textShadow: "0 0 20px rgba(249, 115, 22, 0.5)" }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {stat.value}
                </motion.div>
                <div className="font-rajdhani text-sm tracking-widest uppercase text-muted-foreground group-hover:text-primary transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Investment Sectors */}
      <section className="relative z-10 py-24 px-6" style={{ background: '#0E0A0A' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span 
              className="font-rajdhani text-primary tracking-widest uppercase text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Investment Universe
            </motion.span>
            <motion.h2 
              className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Five Energy Sectors
            </motion.h2>
            <motion.p 
              className="font-inter text-muted-foreground max-w-xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Precision capital deployment across five high-impact sectors driving global transformation.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true, margin: "-100px" }}
          >
            {sectors.map((sector, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                whileHover={{ y: -12, scale: 1.06 }}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="glass-panel-warm rounded-xl p-6 cursor-pointer group hover-lift glow-on-scroll"
              >
                <motion.div 
                  className="w-12 h-12 rounded-lg bg-gradient-fire flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow"
                  whileHover={{ rotate: 360, scale: 1.15 }}
                  transition={{ duration: 0.6 }}
                  style={{ boxShadow: '0 0 20px hsla(24, 95%, 53%, 0.3)' }}
                >
                  <sector.icon size={22} className="text-white" />
                </motion.div>
                <h3 className="font-rajdhani text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{sector.label}</h3>
                <p className="font-inter text-sm text-muted-foreground">{sector.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link to="/invest">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-fire px-10 py-4 rounded-lg font-rajdhani tracking-widest uppercase text-white"
              >
                <span>View Energy Map</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="relative z-10 py-24 px-6" style={{ background: 'rgba(26, 17, 17, 0.5)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="glass-panel-warm rounded-2xl p-12 relative overflow-hidden group cursor-pointer transition-all"
          >
            <div
              className="absolute inset-0 opacity-5 pointer-events-none rounded-2xl"
              style={{
                background: 'radial-gradient(ellipse at 50% 0%, hsl(24, 95%, 53%), transparent 60%)',
              }}
            />
            <motion.div 
              className="relative z-10"
              initial="hidden"
              whileInView="visible"
              variants={staggerContainer}
            >
              <motion.div variants={staggerItem}>
                <Zap size={40} className="text-primary mx-auto mb-6 opacity-80" />
              </motion.div>
              <motion.h2 
                variants={staggerItem}
                className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-6 leading-snug"
              >
                "Capital as Energy.<br />
                <span className="text-gradient-fire">Investment as Ignition."</span>
              </motion.h2>
              <motion.p 
                variants={staggerItem}
                className="font-inter text-lg text-muted-foreground max-w-2xl mx-auto mb-8"
              >
                Harley Concierge Nexus is the premier platform connecting visionary investors with transformative ventures across health, lifestyle, and global innovation sectors.
              </motion.p>
              <motion.div variants={staggerItem}>
                <Link to="/membership">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-fire-outline px-8 py-3 rounded-lg"
                  >
                    Join the Nexus
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
