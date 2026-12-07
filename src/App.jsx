import Navbar from "./pages/navbar"
import OrbitalGalaxy from "./components/ui/galaxy"
import Home from "./pages/home"
import About from "./pages/about"
import Projects from "./pages/projects"
import HowItWorks from "./pages/how-it-works"
import Faq from "./pages/faq"
import Contact from "./pages/contact"
import BackToTop from "./components/ui/back-to-top"
import WhatsAppFloat from "./components/ui/whatsapp-float"
import useScrollReveal from "./hooks/useScrollReveal"

function App() {
  useScrollReveal()

  return (
    <>
      <a
        href="#main-content"
        className="skip-link rounded-full bg-white px-4 py-2 text-sm font-medium text-black focus-visible:outline-none"
      >
        Ir para o conteúdo
      </a>

      <Navbar />

      {/* Um céu só, fixo atrás da página inteira */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
        <OrbitalGalaxy starCount={900} />
      </div>

      <main id="main-content">
        <Home />
        <About />
        <Projects />
        <HowItWorks />
        <Faq />
        <Contact />
      </main>

      <BackToTop />
      <WhatsAppFloat />
    </>
  )
}

export default App
