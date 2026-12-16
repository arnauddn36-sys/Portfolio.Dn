import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import Projets from './components/sections/Projets.jsx'
import Competences from './components/sections/Competences.jsx'
import APropos from './components/sections/APropos.jsx'
import Experiences from './components/sections/Experiences.jsx'
import References from './components/sections/References.jsx'
import Contact from './components/sections/Contact.jsx'

// Le site est une simple suite de sections, de haut en bas.
// L'ordre ici = l'ordre à l'écran. Les projets viennent en premier : c'est ce que les recruteurs cherchent.
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projets />
        <Competences />
        <APropos />
        <Experiences />
        <References />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
