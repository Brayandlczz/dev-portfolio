import Hero from "@/components/sections/Hero"
import Projects from "@/components/sections/Projects"
import Contact from "@/components/sections/Contact"
import Services from "@/components/sections/Services"
import Clients from "@/components/sections/Clients"

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <Clients />
      <Contact />
    </>
  )
}
