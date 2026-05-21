import { useLenis } from './hooks/useLenis'
import { BackgroundArt } from './components/BackgroundArt'
import { Navigation } from './components/Navigation'
import { ScrollProgress } from './components/ScrollProgress'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Contact } from './components/Contact'
import './App.css'

export default function App() {
  useLenis()

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <BackgroundArt />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
