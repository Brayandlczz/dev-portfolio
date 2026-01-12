"use client"

import { useEffect, useState } from "react"
import {
  Home,
  Briefcase,
  Folder,
  Users,
  Mail
} from "lucide-react"

const sections = ["top", "services", "projects", "clients", "contact"]

export default function Header() {
  const [active, setActive] = useState("top")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: "-20% 0px -65% 0px" }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const Item = ({
    id,
    icon: Icon,
    label,
  }: {
    id: string
    icon: any
    label: string
  }) => (
    <a
      href={`#${id}`}
      className={`flex flex-col items-center gap-1 text-xs transition-colors ${
        active === id ? "text-white" : "text-zinc-400"
      }`}
    >
      <Icon size={18} />
      {label}
    </a>
  )

  return (
    <>
      {/* Top header */}
<header className="
  fixed top-0 left-0 right-0 z-50
  bg-zinc-950/70 backdrop-blur-md
  px-4 py-3
  md:px-12 md:py-4
">
  <div className="
    flex items-center
    justify-center
    md:justify-between
    relative
  ">
    {/* Logo */}
    <a
      href="#top"
      className="font-semibold text-white whitespace-nowrap"
    >
      &lt;/&gt; yannie.dev
    </a>

    {/* Desktop nav */}
    <nav className="
      hidden md:flex
      gap-6 text-sm
      absolute md:static
      right-12 md:right-0
      top-1/2 md:top-auto
      -translate-y-1/2 md:translate-y-0
    ">
      {sections.map((id) => (
        <a key={id} href={`#${id}`} className={linkClass(id)}>
          {id === "top" ? "Home" :
           id === "services" ? "Servicios" :
           id === "projects" ? "Proyectos" :
           id === "clients" ? "Clientes" : "Contáctame"}
        </a>
      ))}
    </nav>
  </div>
</header>


      {/* Bottom nav (mobile only) */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-t border-white/10 md:hidden">
        <div className="flex justify-around py-2">
          <Item id="top" icon={Home} label="Home" />
          <Item id="services" icon={Briefcase} label="Servicios" />
          <Item id="projects" icon={Folder} label="Proyectos" />
          <Item id="clients" icon={Users} label="Clientes" />
          <Item id="contact" icon={Mail} label="Contacto" />
        </div>
      </nav>
    </>
  )

  function linkClass(id: string) {
    return `relative pb-1 transition-colors ${
      active === id ? "text-white" : "text-zinc-400 hover:text-white"
    }`
  }
}
