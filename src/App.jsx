import { Routes, Route } from 'react-router-dom'
import { TransitionProvider } from './components/Link'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import Treatments from './pages/Treatments'
import Treatment from './pages/Treatment'
import Dentists from './pages/Dentists'
import SmileGallery from './pages/SmileGallery'
import PatientExperience from './pages/PatientExperience'
import About from './pages/About'
import Contact from './pages/Contact'
import Book from './pages/Book'
import Credits from './pages/Credits'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <TransitionProvider>
      <a href="#main" className="btn btn-sm !absolute top-2 left-2 z-50 -translate-y-20 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/treatments/:slug" element={<Treatment />} />
          <Route path="/our-dentists" element={<Dentists />} />
          <Route path="/smile-gallery" element={<SmileGallery />} />
          <Route path="/patient-experience" element={<PatientExperience />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book" element={<Book />} />
          <Route path="/credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </TransitionProvider>
  )
}
