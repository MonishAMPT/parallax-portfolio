export default function Footer() {
  return (
    <footer style={{
      padding: 'var(--space-8) clamp(var(--space-4), 5vw, var(--space-12))',
      borderTop: '1px solid var(--color-border)',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--space-3)',
    }}>
      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-faint)' }}>
        Designed & built with passion — {new Date().getFullYear()}
      </p>
      <a
        href="https://www.perplexity.ai/computer"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-faint)',
          textDecoration: 'none',
          transition: 'color 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-primary)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-faint)')}
      >
        Created with Perplexity Computer
      </a>
    </footer>
  )
}
