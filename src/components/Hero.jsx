import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FloralOrb from './FloralOrb'

const revealVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] flex items-center overflow-hidden"
      style={{ backgroundColor: '#FFF4F7' }}
      aria-label="Homenagem de aniversário"
    >
      {/* Background gradient layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 80% 40%, #F7C8D4 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 20% 70%, #F4AFC2 0%, transparent 60%)',
        }}
      />

      {/* Animated SVG orb right side */}
      <motion.div
        className="absolute right-0 top-0 w-[55vw] h-[100dvh] pointer-events-none hidden md:block"
        style={{ y, opacity }}
      >
        <FloralOrb />
      </motion.div>

      {/* Thin vertical line accent */}
      <motion.div
        className="absolute left-[8vw] top-0 w-px origin-top pointer-events-none hidden lg:block"
        style={{ backgroundColor: '#F4AFC2', height: '40vh' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 px-8 md:px-[10vw] lg:px-[8vw] py-24 max-w-3xl"
        style={{ opacity }}
      >
        {/* Eyebrow */}
        <motion.p
          className="font-sans text-xs tracking-[0.28em] uppercase mb-8 font-medium"
          style={{ color: '#C98691' }}
          variants={revealVariants}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          1º de maio
        </motion.p>

        {/* Title */}
        <motion.h1
          className="font-serif leading-[1.1] mb-8 text-balance"
          style={{ color: '#3A252B', fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}
          variants={revealVariants}
          initial="hidden"
          animate="visible"
          custom={0.3}
        >
          Feliz aniversário,
          <br />
          <em style={{ color: '#C98691', fontStyle: 'italic' }}>Simone Duarte.</em>
        </motion.h1>

        {/* Separator */}
        <motion.div
          className="w-16 h-px mb-8 origin-left"
          style={{ backgroundColor: '#F4AFC2' }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        />

        {/* Body */}
        <motion.p
          className="font-sans font-light leading-[1.85] text-balance"
          style={{ color: '#3A252B', fontSize: 'clamp(1rem, 1.4vw, 1.15rem)', maxWidth: '52ch', opacity: 0.85 }}
          variants={revealVariants}
          initial="hidden"
          animate="visible"
          custom={0.55}
        >
          Hoje é dia de celebrar a sua vida, Simone. Celebrar o seu jeito de cuidar, a sua força
          silenciosa, o amor que você entrega nos detalhes e a presença bonita que transforma a
          nossa família. Este é um pequeno presente para lembrar o quanto você é amada.
        </motion.p>

        {/* Scroll hint */}
        <motion.div
          className="mt-16 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div
            className="w-px h-10 origin-top"
            style={{ backgroundColor: '#F4AFC2' }}
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span
            className="font-sans text-xs tracking-widest uppercase"
            style={{ color: '#C98691', opacity: 0.7 }}
          >
            Continue
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
