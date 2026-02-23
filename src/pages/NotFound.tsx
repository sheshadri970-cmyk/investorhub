import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { imageZoom, wordReveal, scrollSnap } from '@/animations/variants';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="flex min-h-screen items-center justify-center overflow-hidden" style={{ background: '#0E0A0A' }}>
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, #DC2626 0%, transparent 50%), radial-gradient(circle at 80% 80%, #F97316 0%, transparent 50%)",
          backgroundSize: "200% 200%",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6"
      >
        {/* Animated 404 Number */}
        <div className="mb-8 relative">
          <motion.div
            className="flex justify-center items-center gap-4 mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          >
            <motion.span
              className="font-orbitron text-8xl font-bold text-gradient-rainbow"
              animate={{
                y: [0, -10, 0],
                rotateZ: [0, -5, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              4
            </motion.span>
            
            <motion.div
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: "conic-gradient(from 0deg, #DC2626, #F97316, #FB923C, #DC2626)",
                boxShadow: "0 0 30px rgba(249, 115, 22, 0.4)",
              }}
            >
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center">
                <span className="font-orbitron text-2xl font-bold text-primary">?</span>
              </div>
            </motion.div>
            
            <motion.span
              className="font-orbitron text-8xl font-bold text-gradient-rainbow"
              animate={{
                y: [0, -10, 0],
                rotateZ: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3,
              }}
            >
              4
            </motion.span>
          </motion.div>
        </div>

        {/* Heading */}
        <motion.h1 
          variants={itemVariants}
          className="mb-4 text-4xl md:text-5xl font-bold font-orbitron text-foreground leading-tight"
        >
          Page Not Found
        </motion.h1>

        {/* Description */}
        <motion.p 
          variants={itemVariants}
          className="mb-8 text-xl text-muted-foreground font-inter max-w-2xl mx-auto leading-relaxed"
        >
          The venture you're looking for has left the Nexus. It might have been archived, moved, or never existed in our network.
        </motion.p>

        {/* Path Display */}
        <motion.div
          variants={itemVariants}
          className="mb-10 inline-block px-6 py-3 rounded-lg glass-panel-warm border border-primary/30"
        >
          <p className="font-rajdhani text-sm text-muted-foreground uppercase tracking-widest mb-1">Requested Path</p>
          <p className="font-mono text-primary break-all">{location.pathname}</p>
        </motion.div>

        {/* ActionButtons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-fire px-8 py-4 rounded-xl font-rajdhani tracking-widest uppercase text-white flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Home size={18} />
              <span>Return to Nexus</span>
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-fire-outline px-8 py-4 rounded-xl font-rajdhani tracking-widest uppercase flex items-center justify-center gap-2 w-full sm:w-auto"
            onClick={() => window.history.back()}
          >
            <ArrowRight size={18} />
            <span>Go Back</span>
          </motion.button>
        </motion.div>

        {/* Suggestions */}
        <motion.div
          variants={itemVariants}
          className="text-center"
        >
          <p className="font-rajdhani text-xs text-muted-foreground uppercase tracking-widest mb-4">Popular Nexus Destinations</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Explore Ventures", path: "/invest" },
              { label: "Membership Tiers", path: "/membership" },
              { label: "Global Events", path: "/events" },
            ].map((item) => (
              <Link key={item.path} to={item.path}>
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 15px rgba(249, 115, 22, 0.3)"
                  }}
                  className="px-4 py-2 rounded-lg glass-panel-warm font-inter text-sm text-primary hover:border-primary/50 border border-primary/20 transition-all"
                >
                  {item.label}
                </motion.button>
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: ["#DC2626", "#F97316", "#FB923C"][i % 3],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
};

export default NotFound;
