"use client"

import Image from "next/image"

const clients = [
  { name: "React", src: "/clients/react.svg" },
  { name: "Next.js", src: "/clients/nextjs.svg" },
  { name: "TypeScript", src: "/clients/typescript.svg" },
  { name: "Tailwind CSS", src: "/clients/tailwind.svg" },
  { name: "Python", src: "/clients/python.svg" },
  { name: "Supabase", src: "/clients/supabase.svg" },
]

export default function Clientes() {
  return (
    <section
      id="clients"
      className="relative overflow-hidden px-6 py-24 md:px-12"
    >
      <div className="mb-16 max-w-xl">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Clientes
        </h2>
        <p className="mt-4 text-zinc-400">
          Tecnologías y empresas con las que trabajo a diario.
        </p>
      </div>

      <div className="relative space-y-8 overflow-hidden">
        {/* Fila superior */}
        <ul className="clients-track clients-left">
          {[...clients, ...clients].map((client, index) => (
            <li key={`top-${client.name}-${index}`} className="clients-item">
              <Image
                src={client.src}
                alt={client.name}
                width={120}
                height={60}
                className="h-10 w-auto invert opacity-70 transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>

        {/* Fila inferior */}
        <ul className="clients-track clients-right">
          {[...clients, ...clients].map((client, index) => (
            <li key={`bottom-${client.name}-${index}`} className="clients-item">
              <Image
                src={client.src}
                alt={client.name}
                width={120}
                height={60}
                className="h-10 w-auto invert opacity-70 transition-opacity hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
