import About from '../components/About'
import Contact from '../components/Contact'
import Formations from '../components/Formations'
import Hero from '../components/Hero'
import News from '../components/News'
import Partners from '../components/Partners'
import Recruitment from '../components/Recruitment'
import Packs from '../components/Packs'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Packs />
      <Formations />
      <News />
      <Recruitment />
      <Partners />
      <Contact />
    </>
  )
}
