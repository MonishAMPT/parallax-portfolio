import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Mail, Github, Linkedin, Send, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="container" style={{ maxWidth: 'var(--content-narrow)', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Let's Connect
          </span>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginTop: 'var(--space-2)', letterSpacing: '-0.02em', marginBottom: 'var(--space-4)' }}>
            Got a project in <span className="gradient-text">mind?</span>
          </h2>
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: 'var(--space-10)' }}>
            I'm always open to discussing new projects, creative ideas, or opportunities
            to be part of something exciting. Let's build something great together.
          </p>
        </motion.div>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex', flexDirection: 'column', gap: 'var(--space-4)',
            alignItems: 'center',
          }}
        >
          {[
            { icon: <Mail size={20} />, label: 'monish.selvanathan@amperatech.ai', href: 'mailto:monish.selvanathan@amperatech.ai', color: 'var(--color-primary)' },
            { icon: <Github size={20} />, label: 'github.com/monish', href: '#', color: 'var(--color-text)' },
            { icon: <Linkedin size={20} />, label: 'linkedin.com/in/monish', href: '#', color: '#0077b5' },
          ].map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                padding: 'var(--space-4) var(--space-6)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--color-border)',
                background: 'var(--color-surface)',
                color: 'var(--color-text)',
                textDecoration: 'none',
                width: '100%',
                maxWidth: 400,
                transition: 'all 0.3s var(--ease-out)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-primary)'
                e.currentTarget.style.transform = 'translateX(8px)'
                e.currentTarget.style.boxShadow = 'var(--glow-primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.transform = 'translateX(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <span style={{ color: link.color }}>{link.icon}</span>
              <span style={{ fontSize: 'var(--text-sm)', flex: 1, textAlign: 'left' }}>{link.label}</span>
              <ArrowUpRight size={16} style={{ color: 'var(--color-text-faint)' }} />
            </motion.a>
          ))}
        </motion.div>

        {/* Decorative CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ marginTop: 'var(--space-12)' }}
        >
          <a
            href="mailto:monish.selvanathan@amperatech.ai"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-4) var(--space-10)',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, var(--color-primary), #9479ff)',
              color: '#fff', textDecoration: 'none',
              fontWeight: 700, fontSize: 'var(--text-base)',
              transition: 'all 0.3s var(--ease-out)',
              boxShadow: 'var(--glow-primary)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'
              e.currentTarget.style.boxShadow = '0 0 60px rgba(124, 92, 252, 0.5)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
              e.currentTarget.style.boxShadow = 'var(--glow-primary)'
            }}
          >
            <Send size={18} />
            Say Hello
          </a>
        </motion.div>
      </div>
    </section>
  )
}
