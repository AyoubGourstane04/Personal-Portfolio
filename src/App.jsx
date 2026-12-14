import { Navbar } from './layout/Navbar'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Experience } from './sections/Experience'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Footer } from './layout/Footer'

export default function App() {
  return <>
    <Navbar />
    <main>
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
}
