export const ANIMATION_CONFIG = {
  fastIn: { duration: 0.3, ease: 'easeIn' },
  normalIn: { duration: 0.5, ease: 'easeInOut' },
  slowIn: { duration: 0.8, ease: 'easeOut' },
  
  container: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  },

  item: {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  },

  fadeIn: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6 } },
  },

  slideUp: {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  },

  slideInLeft: {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  },

  slideInRight: {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  },

  scaleIn: {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  },

  hover: {
    scale: 1.05,
    transition: { duration: 0.3 },
  },

  hoverGold: {
    color: '#C9A227',
    transition: { duration: 0.3 },
  },
}

export const SCROLL_ANIMATION = {
  whileInView: { opacity: 1, y: 0 },
  initial: { opacity: 0, y: 40 },
  viewport: { once: true, margin: '-100px 0px -100px 0px' },
  transition: { duration: 0.6 },
}
