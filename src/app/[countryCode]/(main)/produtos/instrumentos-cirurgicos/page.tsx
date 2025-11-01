import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Instrumentos Cirúrgicos | Mitaka Brasil",
  description: "Instrumentos cirúrgicos de alta qualidade para procedimentos médicos precisos.",
}

export default function InstrumentosCirurgicos() {
  return (
    <div className="content-container py-6 relative">
      <div className="flex flex-col items-center">
        <h1 className="text-2xl-semi mb-4">Instrumentos Cirúrgicos</h1>
        <p className="text-base-regular text-ui-fg-base text-center max-w-3xl mb-8">
          Nossa linha de instrumentos cirúrgicos foi desenvolvida para proporcionar
          máxima precisão e confiabilidade em procedimentos médicos.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Product cards will be added here */}
        </div>
      </div>
    </div>
  )
}