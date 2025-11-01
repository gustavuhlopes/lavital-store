import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Sistemas de Imagem | Mitaka Brasil",
  description: "Conheça nossos sistemas de imagem avançados para diagnóstico e procedimentos médicos.",
}

export default function SistemasDeImagem() {
  return (
    <div className="content-container py-6 relative">
      <div className="flex flex-col items-center">
        <h1 className="text-2xl-semi mb-4">Sistemas de Imagem</h1>
        <p className="text-base-regular text-ui-fg-base text-center max-w-3xl mb-8">
          Oferecemos sistemas de imagem de última geração para diagnóstico preciso
          e procedimentos médicos avançados.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Product cards will be added here */}
        </div>
      </div>
    </div>
  )
}