import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'motion/react'
import { Gamepad2, Camera, Plane, UtensilsCrossed, MessageSquare, MapPin, Music, Sparkles } from 'lucide-react'

const INTERESTS = [
  { icon: <Gamepad2 size={24} />, label: 'Gaming', description: 'Competitive and story-driven games. From FPS to RPGs.', color: '#7c5cfc', emoji: '🎮' },
  { icon: <Camera size={24} />, label: 'Photography', description: 'Capturing moments, street photography, and landscape shots.', color: '#00e5a0', emoji: '📸' },
  { icon: <Plane size={24} />, label: 'Travel', description: 'Exploring new places, cultures, and collecting experiences.', color: '#ffd93d', emoji: '✈️' },
  { icon: <UtensilsCrossed size={24} />, label: 'Food', description: 'Street food adventures and trying every local cuisine.', color: '#ff6b6b', emoji: '🍕' },
  { icon: <MessageSquare size={24} />, label: 'Debating', description: 'Structured arguments, devil\'s advocate, and civil discourse.', color: '#c084fc', emoji: '💭' },
  { icon: <MapPin size={24} />, label: 'Roaming', description: 'Aimless exploration — the best discoveries are unplanned.', color: '#60a5fa', emoji: '🗺️' },
  { icon: <Music size={24} />, label: 'Music', description: 'Eclectic tastes from lo-fi to metal. Always wearing headphones.', color: '#f472b6', emoji: '🎵' },
  { icon: <Sparkles size={24} />, label: 'Tech', description: 'Building things, breaking things, and figuring out how things work.', color: '#34d399', emoji: '⚡' },
]

const STATS = [
  { value: '14+', label: 'Projects Built' },
  { value: '8', label: 'Skill Domains' },
  { value: '7+', label: 'Cloud Platforms' },
  { value: '∞', label: 'Curiosity' },
]

export default function About() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Parallax background orb */}
      <motion.div style={{
        y: bgY,
        position: 'absolute', top: '20%', right: '-10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,92,252,0.08), transparent 70%)',
        filter: 'blur(80px)', pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 'var(--space-12)', textAlign: 'center' }}
        >
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Beyond the Code
          </span>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginTop: 'var(--space-2)', letterSpacing: '-0.02em' }}>
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        {/* Bio text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            maxWidth: 'var(--content-narrow)',
            margin: '0 auto var(--space-12)',
            textAlign: 'center',
          }}
        >
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>
            I'm a developer who thrives at the intersection of engineering and creativity.
            From building full-stack web apps to training deep learning models, I enjoy
            the entire spectrum of what software can do. When I'm not coding, you'll find
            me gaming, debating random topics, hunting for great street food, or wandering
            somewhere with a camera.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-4)',
            marginBottom: 'var(--space-16)',
          }}
          className="stats-grid"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              style={{
                textAlign: 'center',
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div style={{
                fontSize: 'var(--text-xl)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: 'var(--color-primary)',
                marginBottom: 'var(--space-1)',
              }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Interests heading */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          style={{
            fontSize: 'var(--text-lg)',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: 'var(--space-8)',
            fontFamily: 'var(--font-display)',
          }}
        >
          Things that keep me <span style={{ color: 'var(--color-accent)' }}>going</span>
        </motion.h3>

        {/* Interest cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 'var(--space-4)',
          }}
          className="interest-grid"
        >
          {INTERESTS.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.08 }}
              style={{
                padding: 'var(--space-5)',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                transition: 'all 0.3s var(--ease-out)',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = item.color
                e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)'
                e.currentTarget.style.boxShadow = `0 0 30px ${item.color}20`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.transform = 'translateY(0) scale(1)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
                <span style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-md)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: `${item.color}15`,
                  color: item.color,
                  fontSize: '1.2rem',
                }}>
                  {item.emoji}
                </span>
                <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{item.label}</span>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .interest-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
