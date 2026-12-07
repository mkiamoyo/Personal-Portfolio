import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'

function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Gallery />
      <Contact />
    </main>
  )
}

export default Home