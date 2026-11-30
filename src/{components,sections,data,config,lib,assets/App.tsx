import Header from './components/Header'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Journey from './sections/Journey'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Testimonials from './sections/Testimonials'
import Resume from './sections/Resume'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Journey />
        <Education />
        <Certifications />
        <Testimonials />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
