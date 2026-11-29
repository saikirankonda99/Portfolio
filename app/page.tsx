import VideoIntro from '@/components/VideoIntro'
import About from '@/components/About/About'
import Projects from '@/components/Projects/Projects'
import Contact from '@/components/Contact/Contact'

export default function Home() {
  return (
    <>
      <VideoIntro
        tagline="AI/GenAI & Software Engineer"
        firstName="Sai Kiran"
        lastName="Konda"
        role="Python, SQL & Google Cloud. Building Sales Studio, a private AI analytics pilot."
        scrollToId="about"
      />
      <About />
      <Projects />
      <Contact />
    </>
  )
}
