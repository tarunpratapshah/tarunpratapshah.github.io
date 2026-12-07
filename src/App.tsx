import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import {
  About,
  Awards,
  Beyond,
  Education,
  Experience,
  Gallery,
  Publications,
  Research,
  Skills,
} from './components/Sections'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Research />
        <Publications />
        <Awards />
        <Skills />
        <Gallery />
        <Beyond />
      </main>
      <Footer />
    </>
  )
}
