export const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Stagger container
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Hover lift effect
export const hoverLift = {
  whileHover: {
    scale: 1.04,
    y: -5,
    transition: { type: "spring", stiffness: 200 }
  }
};

// Slide in from left
export const slideInLeft = {
  hidden: {
    opacity: 0,
    x: -60
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

// Slide in from right
export const slideInRight = {
  hidden: {
    opacity: 0,
    x: 60
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

// Scale and fade
export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Floating animation
export const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Glow pulse
export const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(249, 115, 22, 0.3)",
      "0 0 40px rgba(249, 115, 22, 0.6)",
      "0 0 20px rgba(249, 115, 22, 0.3)"
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Rotate scale
export const rotateScale = {
  hidden: {
    opacity: 0,
    rotate: -10,
    scale: 0.8
  },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
};

// Bounce enter
export const bounceEnter = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      duration: 0.8
    }
  }
};

// Shimmer effect
export const shimmer = {
  animate: {
    backgroundPosition: ["0% 0%", "100% 0%"],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Feature item stagger
export const featureStagger = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

// Flip animation
export const flipCard = {
  hidden: {
    opacity: 0,
    rotateY: -90
  },
  visible: {
    opacity: 1,
    rotateY: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Expand animation
export const expandHeight = {
  hidden: {
    opacity: 0,
    height: 0
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
  };

// Blur fade
export const blurFade = {
  hidden: {
    opacity: 0,
    filter: "blur(10px)",
    y: -20
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Stagger list items
export const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut"
    }
  }
};

// Orbit animation
export const orbit = {
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Pulse animation
export const pulse = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Vertical slide up
export const slideUp = {
  hidden: {
    opacity: 0,
    y: 50
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Horizontal expand
export const expandX = {
  hidden: {
    opacity: 0,
    width: 0
  },
  visible: {
    opacity: 1,
    width: "auto",
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

// Transform on hover (for cards)
export const cardHover = {
  whileHover: {
    y: -8,
    rotateX: 5,
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
  },
  transition: { duration: 0.3 }
};

// ===== NEW ANIMATIONS INSPIRED BY LANDO NORRIS SITE =====

// Image zoom on hover (smooth parallax-like effect)
export const imageZoom = {
  initial: { scale: 1 },
  whileHover: { scale: 1.08 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// Text reveal with clip path
export const textReveal = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

// Staggered text word reveal
export const wordReveal = {
  container: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  },
  child: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }
};

// Parallax scroll effect
export const parallaxScroll = (offset = 50) => ({
  initial: { y: 0 },
  whileInView: { y: offset },
  transition: { duration: 1, ease: "easeOut" }
});

// Marquee / Infinite scroll animation
export const marquee = {
  animate: {
    x: ["0%", "-100%"],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Sticky scroll reveal (content sticks while scrolling)
export const stickyReveal = {
  hidden: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

// Image tilt on hover
export const imageTilt = {
  whileHover: {
    rotateX: 8,
    rotateY: -8,
    scale: 1.03,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

// Blur to sharp reveal (hero/header effect)
export const blurReveal = {
  hidden: {
    opacity: 0,
    filter: "blur(20px)"
  },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: "easeOut"
    }
  }
};

// Container for creating scroll-triggered gallery
export const horizontalScroll = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Gallery item with stagger
export const galleryItem = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

// Split screen reveal (left/right from center)
export const splitReveal = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transformOrigin: "center",
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

// Gradient shift animation
export const gradientShift = {
  animate: {
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Number counter with bounce
export const numberBounce = {
  animate: {
    y: [0, -5, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Rotate infinite (for spinners/loaders)
export const spin = {
  animate: {
    rotate: 360,
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

// Smooth scroll snap effect
export const scrollSnap = {
  whileInView: { opacity: 1, y: 0 },
  initial: { opacity: 0, y: 50 },
  transition: { duration: 0.6 }
};

// Hover lift with glow
export const liftGlow = {
  whileHover: {
    y: -12,
    boxShadow: "0 20px 60px rgba(249, 115, 22, 0.3)",
    transition: { duration: 0.4, ease: "easeOut" }
  }
};