export default function Contact() {
  return (
      <section
        id="contact"
        className="min-h-screen scroll-mt-24 px-6 py-24 md:px-12"
      >
      <h2 className="mb-6 text-3xl font-bold">Contacto</h2>

      <p className="mb-6 max-w-md text-zinc-400">
        ¿Tienes un proyecto en mente o quieres trabajar conmigo?
      </p>

      <a
        href="mailto:iyanniescript.dev@gmail.com"
        className="inline-block rounded-lg bg-indigo-500 px-6 py-3 font-medium text-white hover:bg-indigo-400"
      >
        Escríbeme
      </a>
    </section>
  )
}
