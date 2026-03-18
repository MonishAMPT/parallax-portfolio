import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'

const ROLES = ['Full-Stack Developer', 'ML Engineer', 'Cloud Architect', 'Creative Technologist']

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  return (
    <section
      ref={ref}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingInline: 'clamp(var(--space-4), 5vw, var(--space-12))',
      }}
    >
      {/* Gradient orbs for parallax depth */}
      <motion.div style={{ y: y1, position: 'absolute', top: '10%', left: '15%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,92,252,0.15), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <motion.div style={{ y: y2, position: 'absolute', bottom: '10%', right: '10%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,229,160,0.12), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,107,0.06), transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />

      <motion.div style={{ opacity, scale, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Status pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-4)',
            borderRadius: 'var(--radius-full)',
            border: '1px solid var(--color-border)',
            background: 'var(--color-surface)',
            marginBottom: 'var(--space-8)',
            fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-accent)', animation: 'pulse 2s ease-in-out infinite', boxShadow: '0 0 12px var(--color-accent)' }} />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, type: 'spring', damping: 25, stiffness: 100 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-hero)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            marginBottom: 'var(--space-4)',
          }}
        >
          <span>Monish</span>
          <br />
          <span className="gradient-text">Selvanathan</span>
        </motion.h1>

        {/* Rotating roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--color-text-muted)',
            marginBottom: 'var(--space-8)',
          }}
        >
          <RotatingText roles={ROLES} />
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', marginBottom: 'var(--space-8)' }}
        >
          {[
            { icon: <Github size={20} />, href: '#', label: 'GitHub' },
            { icon: <Linkedin size={20} />, href: '#', label: 'LinkedIn' },
            { icon: <Mail size={20} />, href: '#', label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              style={{
                width: 48, height: 48, borderRadius: 'var(--radius-full)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
                transition: 'all 0.3s var(--ease-out)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-primary)'
                e.currentTarget.style.color = 'var(--color-primary)'
                e.currentTarget.style.boxShadow = 'var(--glow-primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.color = 'var(--color-text-muted)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {s.icon}
            </a>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a
            href="#projects"
            style={{
              padding: 'var(--space-3) var(--space-8)',
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-primary)',
              color: '#fff', textDecoration: 'none',
              fontWeight: 600, fontSize: 'var(--text-sm)',
              transition: 'all 0.3s var(--ease-out)',
              boxShadow: 'var(--glow-primary)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(124, 92, 252, 0.5)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--glow-primary)' }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            style={{
              padding: 'var(--space-3) var(--space-8)',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text)', textDecoration: 'none',
              fontWeight: 600, fontSize: 'var(--text-sm)',
              transition: 'all 0.3s var(--ease-out)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--color-border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        style={{
          position: 'absolute', bottom: 'var(--space-8)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 'var(--space-2)', color: 'var(--color-text-faint)',
          fontSize: 'var(--text-xs)',
        }}
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  )
}

function RotatingText({ roles }: { roles: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % roles.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [roles.length])

  return (
    <div style={{ overflow: 'hidden', height: '2em' }}>
      <div style={{
        transform: `translateY(-${currentIndex * 2}em)`,
        transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {roles.map((r, i) => (
          <div key={i} style={{ height: '2em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {r}
          </div>
        ))}
      </div>
    </div>
  )
}
