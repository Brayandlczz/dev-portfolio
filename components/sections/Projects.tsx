"use client"

import { projects } from "@/data/projects"
import { techIcons } from "@/components/tech-icons"

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-24 md:px-12">
      <h2 className="mb-12 text-3xl font-bold text-white">
        Proyectos
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
          >
            <h3 className="text-xl font-semibold text-white">
              {project.title}
            </h3>

            <p className="mt-2 text-zinc-400">
              {project.description}
            </p>

            {/* ICONOS */}
            <ul className="mt-4 flex flex-wrap items-center gap-4">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  title={tech}
                  className="text-xl text-zinc-100 transition hover:text-indigo-400"
                >
                  {techIcons[tech] ?? (
                    <span className="text-xs">{tech}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
