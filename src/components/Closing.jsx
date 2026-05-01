import { motion } from 'framer-motion'

export default function Closing() {
  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden py-24"
      style={{ backgroundColor: '#FFF8EF' }}
      aria-label="Agradecimentos finais"
    >
      {/* Background warm gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 60%, #F8EFE3 0%, transparent 70%)',
        }}
      />

      {/* Rosa accent top from hero — cycling back */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{ backgroundColor: '#C98691', opacity: 0.2 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: 'easeOut' }}
      />

      {/* Decorative arc */}
      <motion.div
        className="absolute top-8 right-8 opacity-20 pointer-events-none hidden md:block"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        style={{ transformOrigin: 'center' }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none" aria-hidden="true">
          <circle cx="100" cy="100" r="90" stroke="#C98691" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="60" stroke="#C98691" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="30" stroke="#C98691" strokeWidth="0.4" />
        </svg>
      </motion.div>

      <div className="relative z-10 px-8 md:px-[10vw] lg:px-[8vw] max-w-4xl">
        {/* Eyebrow */}
        <motion.p
          className="font-sans text-xs tracking-[0.28em] uppercase mb-10 font-medium"
          style={{ color: '#C98691' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          Com todo amor
        </motion.p>

        {/* Headline */}
        <motion.h2
          className="font-serif leading-[1.1] mb-10 text-balance"
          style={{ color: '#332C27', fontSize: 'clamp(2rem, 4.5vw, 3.8rem)' }}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Simone, você é profundamente{' '}
          <em style={{ color: '#C98691', fontStyle: 'italic' }}>amada.</em>
        </motion.h2>

        {/* Separator */}
        <motion.div
          className="w-16 h-px mb-10 origin-left"
          style={{ backgroundColor: '#C98691', opacity: 0.35 }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />

        {/* Message */}
        <motion.p
          className="font-sans font-light leading-[1.95] text-balance"
          style={{
            color: '#332C27',
            opacity: 0.75,
            fontSize: 'clamp(1rem, 1.4vw, 1.12rem)',
            maxWidth: '58ch',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.75, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Simone, este presente é uma forma simples de dizer algo imenso: você é profundamente
          amada. Obrigado por ser cuidado, força, colo, conselho, alegria e presença. Que este
          novo ciclo te encontre com o coração leve, cercada de amor e com a certeza de que a
          sua vida é um presente para todos nós.
        </motion.p>

        {/* Family signature */}
        <motion.p
          className="font-serif italic mt-16"
          style={{ color: '#C98691', fontSize: 'clamp(1.1rem, 1.8vw, 1.35rem)' }}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        >
          Por toda a família.
        </motion.p>

        {/* Closing signature line */}
        <motion.div
          className="mt-20 flex items-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="w-12 h-px" style={{ backgroundColor: '#C98691', opacity: 0.4 }} />
          <p
            className="font-serif italic text-sm"
            style={{ color: '#C98691', opacity: 0.6 }}
          >
            Com amor, sempre.
          </p>
        </motion.div>
      </div>

      {/* Bottom rosa orb echo */}
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, #F4AFC2, transparent 70%)',
          transform: 'translate(30%, 30%)',
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 0.2, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </section>
  )
}
