import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ParticleField from './components/ParticleField'

export interface Project {
  id: number
  title: string
  category: string
  tags: string[]
  description: string
  image: string
  year: number
  link: string
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme === 'light' ? 'light-actual' : 'dark'
    )
  }, [theme])

  useEffect(() => {
    fetch('/projects.json')
      .then((r) => r.json())
      .then((data) => setProjects(data))
      .catch(() => {})
  }, [])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <>
      <CustomCursor />
      <ParticleField />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Skills />
        <Projects projects={projects} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
