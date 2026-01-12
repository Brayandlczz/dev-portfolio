"use client"

import { motion } from "framer-motion"
import { TypewriterEffectSmooth } from "@/components/ui/typewriter-effect"
import { WavyBackground } from "@/components/ui/wavy-background"

export default function Hero() {
  const words = [
    { text: "Desarrollador", className: "text-white" },
    { text: "Frontend", className: "text-white" },
    { text: "con", className: "text-white" },
    {
      text: "React y Next.js",
      className: "text-indigo-700",
    },
  ]

  return (
    <section id="top" className="scroll-mt-24">
      <WavyBackground
        className="relative flex min-h-screen items-center px-6 md:px-12"
        backgroundFill="#020617"
        waveOpacity={0.15}
        blur={10}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-5xl"
        >
          <p className="mb-4 text-sm tracking-widest text-zinc-100">
            Brayan Alegría de la Cruz
          </p>

          <TypewriterEffectSmooth
            words={words}
            className="text-4xl font-bold tracking-tight leading-[1.25] text-white md:text-6xl"
          />

          <p className="mt-6 max-w-xl text-lg text-zinc-100">
            Construyo interfaces modernas, rápidas y escalables con foco en
            experiencia de usuario y performance.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="rounded-lg border border-white/20 px-6 py-3 text-white hover:bg-white/10"
            >
              Ver proyectos
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3 text-white hover:bg-white/10"
            >
              Contáctame
            </a>
          </div>
        </motion.div>
      </WavyBackground>
    </section>
  )
}
