import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isMobile = window.matchMedia('(hover: none)').matches
    if (isMobile) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`
      }
    }

    const onHoverIn = () => ringRef.current?.classList.add('cursor-hover')
    const onHoverOut = () => ringRef.current?.classList.remove('cursor-hover')

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15
      ringY += (mouseY - ringY) * 0.15
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`
      }
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [role="button"]').forEach(el => {
      el.addEventListener('mouseenter', onHoverIn)
      el.addEventListener('mouseleave', onHoverOut)
    })
    animate()

    return () => {
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0, width: 8, height: 8,
        background: 'var(--color-primary)', borderRadius: '50%',
        pointerEvents: 'none', zIndex: 10001, mixBlendMode: 'difference',
        transition: 'width 0.2s, height 0.2s',
      }} />
      <div ref={ringRef} className="cursor-ring" style={{
        position: 'fixed', top: 0, left: 0, width: 40, height: 40,
        border: '1.5px solid var(--color-primary)', borderRadius: '50%',
        pointerEvents: 'none', zIndex: 10000, opacity: 0.5,
        transition: 'width 0.3s var(--ease-out), height 0.3s var(--ease-out), opacity 0.3s',
      }} />
      <style>{`
        @media (hover: none) { .cursor-ring, .cursor-ring + div { display: none !important; } }
        .cursor-hover { width: 60px !important; height: 60px !important; opacity: 0.8 !important; border-color: var(--color-accent) !important; }
      `}</style>
    </>
  )
}
