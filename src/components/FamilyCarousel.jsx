import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'

const members = [
  {
    id: 'carlos',
    name: 'Carlos',
    role: 'Marido',
    photo: '/avatares/Carlos (Marido).png',
    message:
      'Feliz aniversário, minha preta ! Obrigado por me aguentar mais um ano Que Deus te encha de bênçãos porque você merece o mundo. Te amo!',
  },
  {
    id: 'guilherme',
    name: 'Guilherme',
    role: 'Filho',
    photo: '/avatares/Guilherme (Filho).png',
    message:
      'Feliz aniversário, mãe! Sou imensamente grato por tudo que você fez e faz por mim. Você é minha inspiração diária, e eu te amo mais do que palavras podem expressar.',
  },
  {
    id: 'gabriela',
    name: 'Gabriela',
    role: 'Filha',
    photo: '/avatares/Gabriela (Filha).png',
    message:
      'Mamãe, feliz aniversário! 💖 Obrigada por todo seu amor, cuidado e por sempre estar ao meu lado. Você é minha base e meu maior exemplo. Que Deus te abençoe com muita saúde, paz e felicidade. Te amo muito! 🎉',
  },
  {
    id: 'mariana',
    name: 'Mariana',
    role: 'Filha',
    photo: '/avatares/Mariana (Filha).png',
    message:
      'mae linda, feliz aniversário, que esse dia seja repleto de alegria, continue sendo essa pessoa incrível que você é! obrigada por ser uma mae tao boa, meu maior exemplo! te amo ❤️',
  },
  {
    id: 'jorge',
    name: 'Jorge',
    role: 'Genro',
    photo: '/avatares/Jorge (Genro).png',
    message:
      'Feliz aniversário Simone(mamãe velha), parabéns pelos 55 aninhos! Que papai do céu te abençoe sempre, muitas felicidades, alegrias e saúde!',
  },
  {
    id: 'lucas',
    name: 'Lucas',
    role: 'Genro',
    photo: '/avatares/Lucas (Genro).png',
    message:
      'Oi minha sogrinha, seu genro preferido está aqui para desejar  um feliz aniversário, e que você aproveite cada momento desse dia tão especial. Agradeço você por ser essa pessoa tão querida e gente boa, espero encher seu saco por um longo tempo ainda. Viva seu dia! Abraços!',
  },
  {
    id: 'vicentina',
    name: 'Vicentina',
    role: 'Mae',
    photo: '/avatares/Vicentina (Mãe).png',
    message:
      'Simone, Que em todos os dias de sua vida, você tenha as mãos de Deus pra te sustentar, o sorriso de Deus para te iluminar, as Palavras de Deus para te guiar, e o Amor de Deus para todo o sempre te abençoar. Feliz Aniversario! ',
  },
  {
    id: 'luna',
    name: 'Luna',
    role: 'Neta',
    photo: '/avatares/Luna (Neta).png',
    audio: '/audio/luna.ogg',
  },
]

const AUTO_PLAY_INTERVAL = 5000

// ─── Audio Player ────────────────────────────────────────────────────────────

const BAR_COUNT = 28

function AudioPlayer({ src, name }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ready, setReady] = useState(false)
  const [bars] = useState(() =>
    Array.from({ length: BAR_COUNT }, () => 0.25 + Math.random() * 0.75)
  )

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onLoaded = () => {
      setDuration(audio.duration)
      setReady(true)
    }
    const onTime = () => setCurrentTime(audio.currentTime)
    const onEnded = () => {
      setPlaying(false)
      setCurrentTime(0)
      audio.currentTime = 0
    }

    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  // Pause when navigating away from Luna
  useEffect(() => {
    return () => {
      audioRef.current?.pause()
      setPlaying(false)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play()
      setPlaying(true)
    }
  }

  const seek = (e) => {
    if (!ready) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audioRef.current.currentTime = ratio * duration
    setCurrentTime(ratio * duration)
  }

  const fmt = (s) => {
    if (!isFinite(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const progress = duration > 0 ? currentTime / duration : 0

  return (
    <div className="w-full">
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Waveform + play button row */}
      <div className="flex items-center gap-5">
        {/* Play / Pause */}
        <motion.button
          onClick={togglePlay}
          className="flex-shrink-0 flex items-center justify-center rounded-full focus:outline-none"
          style={{
            width: 52,
            height: 52,
            backgroundColor: '#F4AFC2',
            boxShadow: '0 6px 24px rgba(196,134,145,0.30)',
          }}
          whileHover={{ scale: 1.06, backgroundColor: '#F099B2' }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.18 }}
          aria-label={playing ? 'Pausar' : 'Reproduzir mensagem de Luna'}
        >
          <AnimatePresence mode="wait">
            {playing ? (
              <motion.svg
                key="pause"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="white"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.15 }}
              >
                <rect x="3" y="2.5" width="4.5" height="13" rx="1.5" />
                <rect x="10.5" y="2.5" width="4.5" height="13" rx="1.5" />
              </motion.svg>
            ) : (
              <motion.svg
                key="play"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="white"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.15 }}
              >
                <path d="M4 2.5L15 9L4 15.5V2.5Z" />
              </motion.svg>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Waveform bars */}
        <div
          className="flex-1 flex items-center gap-[3px] cursor-pointer"
          style={{ height: 48 }}
          onClick={seek}
          role="slider"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={currentTime}
          aria-label="Posição do áudio"
        >
          {bars.map((h, i) => {
            const barProgress = i / BAR_COUNT
            const filled = barProgress <= progress
            const isActive = playing && Math.abs(barProgress - progress) < 2 / BAR_COUNT

            return (
              <motion.div
                key={i}
                className="flex-1 rounded-full"
                style={{
                  backgroundColor: filled ? '#C98691' : '#F4AFC2',
                  opacity: filled ? 1 : 0.45,
                  minWidth: 2,
                }}
                animate={{
                  height: isActive
                    ? `${h * 100}%`
                    : playing
                      ? `${h * 60 + Math.sin(Date.now() / 300 + i) * 10}%`
                      : `${h * 55}%`,
                  scaleY: playing && filled ? [1, 1.15, 0.9, 1.05, 1] : 1,
                }}
                transition={
                  playing
                    ? { duration: 0.4 + h * 0.3, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: i * 0.03 }
                    : { duration: 0.3 }
                }
              />
            )
          })}
        </div>
      </div>

      {/* Progress bar (scrubber) */}
      <div
        className="relative mt-4 h-1 rounded-full cursor-pointer overflow-hidden"
        style={{ backgroundColor: '#F4AFC2', opacity: 0.5 }}
        onClick={seek}
      >
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ backgroundColor: '#C98691', width: `${progress * 100}%` }}
        />
      </div>

      {/* Time */}
      <div className="flex justify-between mt-2">
        <span className="font-sans text-xs" style={{ color: '#C98691', opacity: 0.7 }}>
          {fmt(currentTime)}
        </span>
        <span className="font-sans text-xs" style={{ color: '#C98691', opacity: 0.45 }}>
          {fmt(duration)}
        </span>
      </div>

      {/* Label */}
      <p
        className="font-sans text-xs mt-3 tracking-wide"
        style={{ color: '#3A252B', opacity: 0.45 }}
      >
        Toque para ouvir a mensagem de {name}
      </p>
    </div>
  )
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

function Avatar({ member, isSelected, onClick }) {
  const size = isSelected ? 96 : 68

  return (
    <motion.button
      onClick={onClick}
      className="relative flex-shrink-0 flex flex-col items-center gap-3 cursor-pointer focus:outline-none group"
      animate={{
        scale: isSelected ? 1 : 0.84,
        opacity: isSelected ? 1 : 0.42,
      }}
      whileHover={!isSelected ? { scale: 0.92, opacity: 0.72 } : {}}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      aria-label={`Ver mensagem de ${member.name}`}
      aria-pressed={isSelected}
    >
      <AnimatePresence>
        {isSelected && (
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size + 20,
              height: size + 20,
              top: -10,
              left: '50%',
              x: '-50%',
              background: 'radial-gradient(circle, rgba(196,134,145,0.25) 0%, transparent 70%)',
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      <motion.div
        className="relative rounded-full overflow-hidden flex-shrink-0"
        animate={{
          width: size,
          height: size,
          boxShadow: isSelected
            ? '0 0 0 2px #F4AFC2, 0 10px 36px rgba(196,134,145,0.22), 0 2px 8px rgba(196,134,145,0.12)'
            : '0 0 0 1px #F0E8EC, 0 2px 8px rgba(0,0,0,0.06)',
        }}
        transition={{ duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <img
          src={member.photo}
          alt={member.name}
          draggable={false}
          className="w-full h-full object-cover select-none"
          style={{ userSelect: 'none' }}
        />
        <AnimatePresence>
          {isSelected && (
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18), transparent 65%)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="text-center"
        animate={{ opacity: isSelected ? 1 : 0.55 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-sans font-medium text-sm leading-none mb-1" style={{ color: '#3A252B' }}>
          {member.name}
        </p>
        <p className="font-sans text-xs tracking-wide" style={{ color: '#C98691', opacity: 0.85 }}>
          {member.role}
        </p>
      </motion.div>
    </motion.button>
  )
}

// ─── Nav Arrow ───────────────────────────────────────────────────────────────

function NavArrow({ direction, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="flex items-center justify-center rounded-full focus:outline-none flex-shrink-0"
      style={{
        width: 40,
        height: 40,
        backgroundColor: '#FFF0F4',
        border: '1px solid #F4AFC2',
      }}
      whileHover={{ scale: 1.08, backgroundColor: '#FADADF' }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      aria-label={direction === 'prev' ? 'Anterior' : 'Proximo'}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        style={{ transform: direction === 'prev' ? 'rotate(180deg)' : 'none' }}
      >
        <path
          d="M6 3L11 8L6 13"
          stroke="#C98691"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.button>
  )
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function FamilyCarousel() {
  const [selected, setSelected] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [progress, setProgress] = useState(0)
  const autoPlayRef = useRef(null)
  const progressRef = useRef(null)
  const startTimeRef = useRef(null)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    containScroll: 'trimSnaps',
    dragFree: true,
  })

  const handleSelect = useCallback(
    (index, pauseAutoPlay = true) => {
      setSelected(index)
      emblaApi?.scrollTo(index)
      if (pauseAutoPlay) {
        setIsAutoPlaying(false)
        setProgress(0)
      }
    },
    [emblaApi]
  )

  const handlePrev = useCallback(() => {
    handleSelect((selected - 1 + members.length) % members.length)
  }, [selected, handleSelect])

  const handleNext = useCallback(() => {
    handleSelect((selected + 1) % members.length)
  }, [selected, handleSelect])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handlePrev, handleNext])

  useEffect(() => {
    if (!isAutoPlaying) {
      cancelAnimationFrame(progressRef.current)
      clearTimeout(autoPlayRef.current)
      return
    }

    setProgress(0)
    startTimeRef.current = performance.now()

    const tick = (now) => {
      const pct = Math.min((now - startTimeRef.current) / AUTO_PLAY_INTERVAL, 1)
      setProgress(pct)
      if (pct < 1) progressRef.current = requestAnimationFrame(tick)
    }
    progressRef.current = requestAnimationFrame(tick)

    autoPlayRef.current = setTimeout(() => {
      setSelected((prev) => {
        const next = (prev + 1) % members.length
        emblaApi?.scrollTo(next)
        return next
      })
      setProgress(0)
      startTimeRef.current = performance.now()
    }, AUTO_PLAY_INTERVAL)

    return () => {
      cancelAnimationFrame(progressRef.current)
      clearTimeout(autoPlayRef.current)
    }
  }, [isAutoPlaying, selected, emblaApi])

  const toggleAutoPlay = () => {
    setIsAutoPlaying((v) => !v)
    if (!isAutoPlaying) setProgress(0)
  }

  const current = members[selected]

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden py-24"
      style={{ backgroundColor: '#FFFFFF' }}
      aria-label="Mensagens da familia"
    >
      {/* Heading */}
      <motion.div
        className="px-8 md:px-[10vw] mb-16"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <p
          className="font-sans text-xs tracking-[0.28em] uppercase mb-4 font-medium"
          style={{ color: '#C98691' }}
        >
          Com amor de
        </p>
        <h2
          className="font-serif leading-[1.08]"
          style={{ color: '#3A252B', fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
        >
          Quem te ama.
        </h2>
      </motion.div>

      {/* Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div
          className="flex items-end gap-6 md:gap-10"
          style={{ paddingLeft: 'calc(50% - 48px)', paddingRight: 'calc(50% - 48px)' }}
        >
          {members.map((member, i) => (
            <Avatar
              key={member.id}
              member={member}
              isSelected={selected === i}
              onClick={() => handleSelect(i)}
            />
          ))}
        </div>
      </div>

      {/* Controls: prev · dots · next */}
      <div className="flex justify-center items-center gap-4 mt-10 mb-14">
        <NavArrow direction="prev" onClick={handlePrev} />
        <div className="flex items-center gap-2">
          {members.map((m, i) => (
            <button
              key={m.id}
              onClick={() => handleSelect(i)}
              aria-label={`Selecionar ${m.name}`}
              className="rounded-full focus:outline-none transition-all duration-300"
              style={{
                width: selected === i ? 22 : 6,
                height: 6,
                backgroundColor: selected === i ? '#C98691' : '#F4AFC2',
              }}
            />
          ))}
        </div>
        <NavArrow direction="next" onClick={handleNext} />
      </div>

      {/* Auto-play progress + toggle */}
      <div className="flex flex-col items-center gap-2 mb-10 -mt-8">
        <div
          className="relative w-40 h-0.5 rounded-full overflow-hidden"
          style={{ backgroundColor: '#F4AFC2', opacity: 0.4 }}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ backgroundColor: '#C98691', width: `${progress * 100}%` }}
          />
        </div>
        <button
          onClick={toggleAutoPlay}
          className="flex items-center gap-1.5 focus:outline-none"
          style={{ color: '#C98691', opacity: 0.55 }}
        >
          <AnimatePresence mode="wait">
            {isAutoPlaying ? (
              <motion.svg key="pause" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"
                initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.2 }}
              >
                <rect x="2" y="1.5" width="3" height="9" rx="1" />
                <rect x="7" y="1.5" width="3" height="9" rx="1" />
              </motion.svg>
            ) : (
              <motion.svg key="play" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"
                initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: 0.2 }}
              >
                <path d="M2 1.5L10 6L2 10.5V1.5Z" />
              </motion.svg>
            )}
          </AnimatePresence>
          <span className="font-sans text-xs tracking-wide">
            {isAutoPlaying ? 'pausar' : 'continuar'}
          </span>
        </button>
      </div>

      {/* Message / Audio */}
      <div className="px-8 md:px-[10vw] max-w-3xl mx-auto w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.48, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {current.audio ? (
              <AudioPlayer key={current.id} src={current.audio} name={current.name} />
            ) : (
              <>
                <div
                  className="font-serif text-6xl select-none"
                  style={{ color: '#F4AFC2', lineHeight: 0.75, marginBottom: '1rem' }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>
                <p
                  className="font-sans font-light leading-[1.92] text-balance"
                  style={{ color: '#3A252B', opacity: 0.72, fontSize: 'clamp(1rem, 1.3vw, 1.1rem)' }}
                >
                  {current.message}
                </p>
              </>
            )}

            <div className="mt-6 flex items-center gap-3">
              <div className="w-8 h-px flex-shrink-0" style={{ backgroundColor: '#F4AFC2' }} />
              <span className="font-sans text-sm italic" style={{ color: '#C98691' }}>
                {current.name}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
