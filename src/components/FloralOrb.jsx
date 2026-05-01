import { motion } from 'framer-motion'

export default function FloralOrb() {
  return (
    <svg
      viewBox="0 0 600 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Large background orb */}
      <motion.ellipse
        cx="380"
        cy="340"
        rx="220"
        ry="270"
        fill="#F7C8D4"
        fillOpacity="0.45"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: '380px 340px' }}
      />

      {/* Secondary orb */}
      <motion.ellipse
        cx="320"
        cy="280"
        rx="150"
        ry="180"
        fill="#F4AFC2"
        fillOpacity="0.3"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: '320px 280px' }}
      />

      {/* Floating arc top */}
      <motion.path
        d="M 200 80 Q 380 20 500 160"
        stroke="#C98691"
        strokeWidth="1"
        strokeOpacity="0.5"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.6, ease: 'easeOut' }}
      />

      {/* Curved line bottom */}
      <motion.path
        d="M 150 500 Q 320 580 500 480"
        stroke="#C98691"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        fill="none"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 0.9, ease: 'easeOut' }}
      />

      {/* Small dots constellation */}
      {[
        { cx: 480, cy: 120, r: 3, delay: 0.8 },
        { cx: 510, cy: 200, r: 2, delay: 1 },
        { cx: 160, cy: 420, r: 2.5, delay: 1.1 },
        { cx: 200, cy: 180, r: 2, delay: 1.3 },
        { cx: 440, cy: 540, r: 3, delay: 1.2 },
        { cx: 350, cy: 100, r: 1.5, delay: 1.4 },
      ].map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill="#C98691"
          fillOpacity="0.6"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: dot.delay }}
          style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
        />
      ))}

      {/* Organic petal shape */}
      <motion.path
        d="M 360 200 C 400 150 460 160 470 220 C 480 280 430 330 360 300 C 290 270 280 200 320 180 C 340 170 360 200 360 200Z"
        fill="#F4AFC2"
        fillOpacity="0.25"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: '380px 250px' }}
      />

      {/* Floating ring */}
      <motion.circle
        cx="400"
        cy="420"
        r="80"
        stroke="#F4AFC2"
        strokeWidth="1"
        strokeOpacity="0.5"
        fill="none"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: '400px 420px' }}
      />

      {/* Breathing animation overlay */}
      <motion.ellipse
        cx="360"
        cy="320"
        rx="100"
        ry="120"
        fill="#FFF4F7"
        fillOpacity="0.2"
        animate={{
          rx: [100, 110, 100],
          ry: [120, 130, 120],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '360px 320px' }}
      />
    </svg>
  )
}
