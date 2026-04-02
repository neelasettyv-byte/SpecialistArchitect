import { Nav } from './components/Nav'
import { ChatWidget } from './components/ChatWidget'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Skills } from './sections/Skills'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { Contact } from './sections/Contact'
import { profile } from './data/profile'
import './App.css'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript, and Vite.
        </p>
      </footer>
      <ChatWidget />
    </>
  )
}

export default App
