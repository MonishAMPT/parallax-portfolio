import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { ExternalLink, Filter } from 'lucide-react'
import type { Project } from '../App'

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Machine Learning', 'Deep Learning', 'NLP', 'Generative AI', 'Cloud & DevOps']

export default function Projects({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 'var(--space-12)', textAlign: 'center' }}
        >
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Selected Work
          </span>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginTop: 'var(--space-2)', letterSpacing: '-0.02em' }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Filter chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)',
            justifyContent: 'center', marginBottom: 'var(--space-10)',
          }}
        >
          <Filter size={16} style={{ color: 'var(--color-text-faint)', alignSelf: 'center' }} />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: 'var(--space-1) var(--space-4)',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-xs)',
                fontWeight: 500,
                border: `1px solid ${activeFilter === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
                background: activeFilter === cat ? 'rgba(124, 92, 252, 0.1)' : 'transparent',
                color: activeFilter === cat ? 'var(--color-primary)' : 'var(--color-text-muted)',
                cursor: 'pointer',
                transition: 'all 0.2s var(--ease-out)',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  position: 'relative',
                  borderRadius: 'var(--radius-xl)',
                  overflow: 'hidden',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  transition: 'all 0.4s var(--ease-out)',
                  transform: hoveredId === project.id ? 'translateY(-8px)' : 'translateY(0)',
                  boxShadow: hoveredId === project.id ? 'var(--glow-primary)' : 'none',
                  cursor: 'pointer',
                }}
              >
                {/* Top gradient bar */}
                <div style={{
                  height: 3,
                  background: hoveredId === project.id
                    ? 'linear-gradient(90deg, var(--color-primary), var(--color-accent))'
                    : 'var(--color-border)',
                  transition: 'background 0.3s',
                }} />

                {/* Content */}
                <div style={{ padding: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <span style={{ fontSize: '2rem' }}>{project.image}</span>
                      <div>
                        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{project.title}</h3>
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)' }}>{project.category}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-faint)' }}>{project.year}</span>
                  </div>

                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', lineHeight: 1.6, marginBottom: 'var(--space-4)' }}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1)' }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: 'var(--space-1) var(--space-2)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.7rem',
                          background: 'var(--color-surface-2)',
                          color: 'var(--color-text-muted)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Hover overlay link */}
                  <motion.div
                    initial={false}
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(10,10,15,0.8), transparent 50%)',
                      display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end',
                      padding: 'var(--space-4)',
                      pointerEvents: hoveredId === project.id ? 'auto' : 'none',
                    }}
                  >
                    <span style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                      color: 'var(--color-accent)', fontSize: 'var(--text-sm)', fontWeight: 600,
                    }}>
                      View Project <ExternalLink size={14} />
                    </span>
                  </motion.div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
