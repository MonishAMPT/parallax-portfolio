import { useState, useRef } from 'react'
import { motion, useInView } from 'motion/react'

interface SkillCategory {
  name: string
  icon: string
  color: string
  skills: { name: string; level: string; detail?: string }[]
}

const SKILL_DATA: SkillCategory[] = [
  {
    name: 'Frontend',
    icon: '🎨',
    color: '#7c5cfc',
    skills: [
      { name: 'React.js', level: 'Confident', detail: 'Currently picking up TypeScript' },
      { name: 'Angular', level: 'Intermediate' },
      { name: 'Django', level: 'Intermediate' },
      { name: 'Flutter', level: 'Intermediate', detail: 'Mobile app development' },
    ],
  },
  {
    name: 'Backend',
    icon: '⚙️',
    color: '#00e5a0',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
      { name: 'Python FastAPI/Flask', level: 'Intermediate' },
      { name: 'ORM Tools', level: 'Intermediate' },
    ],
  },
  {
    name: 'Database',
    icon: '🗄️',
    color: '#ffd93d',
    skills: [
      { name: 'MySQL', level: 'Proficient' },
      { name: 'PostgreSQL', level: 'Proficient' },
      { name: 'MongoDB', level: 'Proficient' },
      { name: 'SQLite3', level: 'Proficient' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    icon: '☁️',
    color: '#ff6b6b',
    skills: [
      { name: 'AWS', level: 'Intermediate', detail: 'EC2, S3, Firewall' },
      { name: 'Azure', level: 'Intermediate', detail: 'AppServices, StaticWebApps' },
      { name: 'GCP', level: 'Intermediate', detail: 'Cloud VM deployments' },
      { name: 'Docker', level: 'Intermediate' },
      { name: 'Kubernetes', level: 'Basic' },
      { name: 'Nginx / Apache', level: 'Intermediate', detail: 'Load balancing' },
      { name: 'Google Play Store', level: 'Proficient', detail: 'Packaging & publishing' },
    ],
  },
  {
    name: 'Machine Learning',
    icon: '🧪',
    color: '#c084fc',
    skills: [
      { name: 'Data Pre-processing', level: 'Proficient' },
      { name: 'Pandas / NumPy', level: 'Proficient' },
      { name: 'Forecasting Models', level: 'Intermediate', detail: 'Price prediction' },
      { name: 'Classifier Models', level: 'Intermediate', detail: 'Disease classification' },
    ],
  },
  {
    name: 'Deep Learning',
    icon: '🧠',
    color: '#f472b6',
    skills: [
      { name: 'Computer Vision', level: 'Intermediate', detail: 'CNN: VGG9, ResNet50, YOLO' },
      { name: 'GANs', level: 'Intermediate', detail: 'Pose detection & transformation' },
    ],
  },
  {
    name: 'NLP',
    icon: '💬',
    color: '#60a5fa',
    skills: [
      { name: 'Text Classification', level: 'Intermediate' },
      { name: 'Tokenisation & Lemmatisation', level: 'Intermediate' },
      { name: 'BERT & Variants', level: 'Intermediate', detail: 'RoBERTa, m-BERT' },
    ],
  },
  {
    name: 'Generative AI',
    icon: '✨',
    color: '#34d399',
    skills: [
      { name: 'Prompt Engineering', level: 'Proficient' },
      { name: 'Model Orchestration', level: 'Intermediate' },
      { name: 'Agentic AI', level: 'Intermediate' },
    ],
  },
]

const LEVEL_WIDTH: Record<string, number> = {
  'Basic': 30,
  'Intermediate': 60,
  'Proficient': 80,
  'Confident': 85,
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding"
      style={{ position: 'relative' }}
    >
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 'var(--space-12)', textAlign: 'center' }}
        >
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-primary)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            What I Work With
          </span>
          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginTop: 'var(--space-2)', letterSpacing: '-0.02em' }}>
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)',
            justifyContent: 'center', marginBottom: 'var(--space-10)',
          }}
        >
          {SKILL_DATA.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(i)}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                border: `1px solid ${activeCategory === i ? cat.color : 'var(--color-border)'}`,
                background: activeCategory === i ? `${cat.color}15` : 'transparent',
                color: activeCategory === i ? cat.color : 'var(--color-text-muted)',
                transition: 'all 0.3s var(--ease-out)',
                cursor: 'pointer',
              }}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Skills display */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 'var(--space-4)',
          }}
        >
          {SKILL_DATA[activeCategory].skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              style={{
                padding: 'var(--space-5)',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                transition: 'all 0.3s var(--ease-out)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = SKILL_DATA[activeCategory].color
                e.currentTarget.style.boxShadow = `0 0 30px ${SKILL_DATA[activeCategory].color}15`
                e.currentTarget.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--text-base)' }}>{skill.name}</span>
                <span style={{
                  fontSize: 'var(--text-xs)',
                  padding: 'var(--space-1) var(--space-2)',
                  borderRadius: 'var(--radius-full)',
                  background: `${SKILL_DATA[activeCategory].color}15`,
                  color: SKILL_DATA[activeCategory].color,
                }}>
                  {skill.level}
                </span>
              </div>
              {/* Progress bar */}
              <div style={{
                height: 4, borderRadius: 2,
                background: 'var(--color-surface-3)',
                overflow: 'hidden',
              }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${LEVEL_WIDTH[skill.level] || 50}%` }}
                  transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    height: '100%',
                    borderRadius: 2,
                    background: `linear-gradient(90deg, ${SKILL_DATA[activeCategory].color}, ${SKILL_DATA[activeCategory].color}80)`,
                  }}
                />
              </div>
              {skill.detail && (
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
                  {skill.detail}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
