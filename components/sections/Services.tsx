"use client"

import { Highlighter } from "@/components/ui/highlighter"

export default function Services() {
  const services = [
    {
      title: "Desarrollo web",
      description:
        "Interfaces modernas, accesibles y escalables mediante el uso de frameworks como React, Astro y CMS (Wordpress, Elementor, Kubio).",
    },
    {
      title: "Aplicaciones y Sistemas web",
      description:
        "Diseño y desarrollo de aplicaciones web que satisfagan necesidades tecnológicas reales de tu empresa.",
    },
    {
      title: "Performance & SEO",
      description:
        "Optimización de carga, Core Web Vitals y posicionamiento técnico.",
    },
    {
      title: "Integraciones & APIs",
      description:
        "Autenticación, servicios externos y flujos complejos bien estructurados.",
    },
  ]

  return (
    <section
      id="services"
      className="relative px-6 pt-10 md:px-22 md:pt-1"
    >
      <div className="mb-16 max-w-xl text-center md:text-left mx-auto md:mx-0">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Servicios
        </h2>

        <p className="mt-4 text-zinc-400">
          Soluciones digitales pensadas para crecer, mantener y escalar productos
          reales.
        </p>
      </div>

      <div className="relative grid gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute left-[6px] top-0 h-full w-px bg-gradient-to-b from-indigo-500/60 via-zinc-700/40 to-transparent" />

          <ul className="space-y-16 pl-8 md:pl-12">
            {services.map((service, index) => (
              <li
                key={service.title}
                className="group relative"
              >
                <span className="absolute -left-[10px] top-[6px] h-3 w-3 rounded-full bg-indigo-500 shadow-[0_0_0_6px_rgba(99,102,241,0.15)] transition group-hover:shadow-[0_0_0_10px_rgba(99,102,241,0.25)]" />

                <span className="absolute -left-20 top-0 hidden select-none text-5xl font-bold text-white/10 md:block">
                  0{index + 1}
                </span>

                <div className="pl-6">
                  <h3 className="text-lg font-semibold text-white transition group-hover:text-indigo-400">
                    {service.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <span className="absolute -top-6 left-0 hidden h-px w-12 bg-indigo-500/60 lg:block" />

          <p className="max-w-md text-center text-2xl font-medium leading-tight text-white md:text-3xl lg:text-left">
            La magia de{" "}
            <Highlighter action="underline" color="#6366F1">
              imaginarlo
            </Highlighter>{" "}
            y{" "}
            <Highlighter
              action="highlight"
              color="rgba(255, 255, 255, 0.18)"
            >
              hacerlo realidad.
            </Highlighter>
          </p>
        </div>
      </div>
    </section>
  )
}
