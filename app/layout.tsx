import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"

export const metadata = {
  title: "yannie.dev",
  description: "Portafolio de desarrollador web",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-zinc-950 text-white overflow-x-hidden">
        <Header />

        <main className="min-h-screen pt-20 md:pt-28 pb-16 md:pb-0">

          {children}
        </main>

        <Footer />
      </body>
    </html>
  )
}
