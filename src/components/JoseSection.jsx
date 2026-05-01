import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

function DrawingLine({ delay = 0 }) {
  return (
    <motion.svg viewBox="0 0 400 2" className="w-full max-w-xs" height="2" aria-hidden="true">
      <motion.line
        x1="0" y1="1" x2="400" y2="1"
        stroke="#CBBBA7" strokeWidth="0.8" strokeOpacity="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, delay, ease: 'easeOut' }}
      />
    </motion.svg>
  )
}

function AnimatedArc() {
  return (
    <svg viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <motion.path d="M 50 250 Q 150 80 250 200 Q 350 320 450 120"
        stroke="#CBBBA7" strokeWidth="0.8" strokeOpacity="0.4" fill="none"
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }} transition={{ duration: 2.5, ease: 'easeOut' }} />
      <motion.circle cx="250" cy="150" r="60" stroke="#CBBBA7" strokeWidth="0.6" strokeOpacity="0.25" fill="none"
        initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.5 }} style={{ transformOrigin: '250px 150px' }} />
      <motion.circle cx="250" cy="150" r="30" stroke="#CBBBA7" strokeWidth="0.5" strokeOpacity="0.3" fill="none"
        initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.8 }} style={{ transformOrigin: '250px 150px' }} />
      {[{ cx: 80, cy: 60, r: 2, delay: 1 }, { cx: 420, cy: 80, r: 1.5, delay: 1.2 },
        { cx: 160, cy: 240, r: 2, delay: 1.4 }, { cx: 370, cy: 220, r: 1.5, delay: 1.6 }]
        .map((d, i) => (
          <motion.circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#CBBBA7" fillOpacity="0.5"
            initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: d.delay }} style={{ transformOrigin: `${d.cx}px ${d.cy}px` }} />
        ))}
    </svg>
  )
}

/* ── Polaroid — elemento de conteúdo inline ── */
function Polaroid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: -2, scale: 0.92 }}
      animate={{ opacity: 1, y: 0,  rotate: 2,  scale: 1    }}
      exit={{   opacity: 0, y: 20,  rotate: -2, scale: 0.92 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      style={{
        background: '#FDFCFB',
        padding: '10px 10px 44px',
        boxShadow: '0 20px 56px rgba(0,0,0,0.55), 0 4px 16px rgba(0,0,0,0.35)',
        borderRadius: '1px',
        width: '180px',
        flexShrink: 0,
      }}
    >
      <div style={{ aspectRatio: '4/5', overflow: 'hidden' }}>
        <img
          src="/avatares/Jose (Foto real).jpeg"
          alt="José"
          className="w-full h-full object-cover object-top"
          draggable={false}
        />
      </div>
      <p
        className="text-center font-serif italic mt-2"
        style={{ color: '#5A4637', fontSize: '0.8rem', letterSpacing: '0.04em' }}
      >
        José
      </p>
    </motion.div>
  )
}

/* ── Botão ── */
function RevealButton({ revealed, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      className="mt-7 px-5 py-2.5 rounded-full border font-sans text-xs tracking-[0.22em] uppercase focus:outline-none"
      style={{
        borderColor: 'rgba(203,187,167,0.45)',
        color: '#CBBBA7',
        backgroundColor: 'transparent',
      }}
      whileHover={{ backgroundColor: 'rgba(203,187,167,0.08)' }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2 }}
    >
      {revealed ? 'Ocultar' : 'Revelar foto'}
    </motion.button>
  )
}

/* ── Bloco de texto ── */
const words = [
  'Há presenças que transcendem o tempo e a distância.',
  'José é uma dessas presenças eternas.',
  'Ele vive em cada memória que aquece a alma, nos ensinamentos que carregamos,',
  'no amor silencioso que se revela nos momentos mais simples',
  'e na saudade que, no fundo, é só amor com outro nome.',
]
const closing =
  'Neste dia tão especial, ele está presente de um jeito diferente: não da forma que gostaríamos, mas vivo em cada gesto seu, em cada traço do seu olhar e no amor que você aprendeu com ele. Celebrar você é também celebrar tudo que ele plantou em sua vida com dedicação, força e presença.'

const yearsLoving = new Date().getFullYear() - 1976

function DateInfo() {
  return (
    <motion.p
      className="font-sans font-light tracking-[0.12em]"
      style={{ color: '#CBBBA7', opacity: 0.55, fontSize: '0.78rem', marginTop: '0.5rem', marginBottom: '1.75rem' }}
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 0.55, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.15 }}
    >
      <span style={{ marginRight: '0.35em' }}>✶</span>25 jul. 1949
      <span style={{ margin: '0 0.7em', opacity: 0.35 }}>·</span>
      <span style={{ marginRight: '0.35em' }}>†</span>13 abr. 2026
    </motion.p>
  )
}

function TextContent() {
  return (
    <>
      <div className="space-y-4">
        {words.map((line, i) => (
          <motion.p key={i}
            className="font-sans font-light leading-[1.85]"
            style={{ color: '#E8E2DC', fontSize: 'clamp(0.95rem, 1.3vw, 1.1rem)' }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: i === 0 ? 1 : 0.78, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {i === 0 ? <em style={{ fontStyle: 'italic' }}>{line}</em> : line}
          </motion.p>
        ))}
      </div>
      <motion.div className="my-10 w-12 h-px origin-left"
        style={{ backgroundColor: '#CBBBA7', opacity: 0.4 }}
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }} />
      <motion.p
        className="font-sans font-light leading-[1.9] text-balance"
        style={{ color: '#E8E2DC', opacity: 0.65, fontSize: 'clamp(0.92rem, 1.2vw, 1.05rem)', maxWidth: '54ch' }}
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 0.65, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {closing}
      </motion.p>
      <motion.p
        className="font-sans font-light italic mt-10"
        style={{ color: '#CBBBA7', opacity: 0.8, fontSize: 'clamp(0.92rem, 1.2vw, 1.05rem)' }}
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 0.8, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        Há {yearsLoving} anos te amando e te amarei por toda eternidade.
      </motion.p>
    </>
  )
}

/* ── Bloco: botão + polaroid (inline, no fluxo do conteúdo) ── */
function RevealBlock({ revealed, onToggle }) {
  return (
    <div>
      <RevealButton revealed={revealed} onToggle={onToggle} />
      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="pt-6 pb-2 flex justify-center">
              <Polaroid />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ══════════════════════════════════════════ */
export default function JoseSection() {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  const toggle = () => setRevealed((v) => !v)

  return (
    <section
      ref={ref}
      className="relative min-h-[100dvh] overflow-hidden"
      style={{ backgroundColor: '#2F3033' }}
      aria-label="Memória de José"
    >

      {/* ═══════════ MOBILE ═══════════ */}
      <div className="md:hidden flex flex-col min-h-[100dvh]">

        {/* Zona superior — foto como background (sem overflow-hidden para não clipar o conteúdo) */}
        <div className="relative flex-shrink-0" style={{ minHeight: '52dvh' }}>

          {/* Background photo — sempre visível */}
          <img
            src="/avatares/José (Pai).png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
            style={{ filter: 'grayscale(30%) brightness(0.6)' }}
            draggable={false}
          />
          {/* Fade para fundo da seção */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'linear-gradient(to bottom, rgba(47,48,51,0.15) 0%, rgba(47,48,51,0.45) 55%, #2F3033 100%)',
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'linear-gradient(to right, rgba(47,48,51,0.4) 0%, transparent 40%, transparent 60%, rgba(47,48,51,0.4) 100%)',
          }} />

          {/* Conteúdo: eyebrow + título + linha + botão + polaroid */}
          <div className="relative z-10 px-8 pt-20 pb-10">
            <motion.p
              className="font-sans text-xs tracking-[0.28em] uppercase mb-8 font-medium"
              style={{ color: '#CBBBA7', opacity: 0.75 }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 0.75, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.8 }}
            >
              Memória &amp; Presença Eterna
            </motion.p>

            <motion.h2
              className="font-serif leading-[1.1] mb-2"
              style={{ color: '#E8E2DC', fontSize: 'clamp(2.4rem, 8vw, 3.5rem)' }}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              José.
            </motion.h2>

            <DateInfo />

            <DrawingLine delay={0.2} />

            {/* Botão + polaroid inline abaixo do título */}
            <RevealBlock revealed={revealed} onToggle={toggle} />
          </div>
        </div>

        {/* Zona inferior — texto */}
        <div className="px-8 py-10 pb-24">
          <TextContent />
        </div>
      </div>

      {/* ═══════════ DESKTOP ═══════════ */}
      <div className="hidden md:block">

        <motion.div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 60% 50% at 85% 50%, #3B3B3F 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 10% 70%, rgba(203,187,167,0.08) 0%, transparent 60%)',
          y,
        }} />

        {/* Painel direito — foto sempre visível */}
        <motion.div
          className="absolute inset-y-0 left-[52%] right-0 pointer-events-none overflow-hidden"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img src="/avatares/José (Pai).png" alt="" aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-top"
            style={{ filter: 'grayscale(35%) brightness(0.52)' }} draggable={false} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #2F3033 0%, rgba(47,48,51,0.72) 20%, rgba(47,48,51,0.18) 55%, transparent 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #2F3033 0%, transparent 20%, transparent 80%, #2F3033 100%)' }} />
          <div className="absolute inset-0 opacity-25"><AnimatedArc /></div>
        </motion.div>

        <motion.div className="absolute top-0 left-0 h-px origin-left"
          style={{ backgroundColor: '#CBBBA7', opacity: 0.2, width: '40vw' }}
          initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }} />

        {/* Conteúdo desktop */}
        <div className="relative z-10 flex items-start justify-center flex-col min-h-[100dvh] px-[10vw] lg:px-[8vw] py-24">
          <div className="max-w-xl">
            <motion.p
              className="font-sans text-xs tracking-[0.28em] uppercase mb-10 font-medium"
              style={{ color: '#CBBBA7', opacity: 0.7 }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 0.7, y: 0 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}
            >
              Memória &amp; Presença Eterna
            </motion.p>

            <motion.h2
              className="font-serif leading-[1.1] mb-2"
              style={{ color: '#E8E2DC', fontSize: 'clamp(2.2rem, 4.5vw, 4rem)' }}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              José.
            </motion.h2>

            <DateInfo />

            <DrawingLine delay={0.2} />

            {/* Botão + polaroid inline, abaixo do título */}
            <RevealBlock revealed={revealed} onToggle={toggle} />

            <div className="mt-12">
              <TextContent />
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
