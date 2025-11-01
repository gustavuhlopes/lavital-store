import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Acessórios e Suporte | Mitaka Brasil",
  description: "Acessórios e suporte técnico especializado para equipamentos médicos.",
}

export default function AcessoriosESuporte() {
  return (
    <div className="content-container py-6 relative">
      <div className="flex flex-col items-center">
        <h1 className="text-2xl-semi mb-4">Acessórios e Suporte</h1>
        <p className="text-base-regular text-ui-fg-base text-center max-w-3xl mb-8">
          Encontre todos os acessórios necessários para seus equipamentos e conte com
          nosso suporte técnico especializado.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-ui-bg-subtle p-8 rounded-lg">
            <h2 className="text-xl-semi mb-4">Acessórios</h2>
            <ul className="space-y-4">
              <li>Peças de reposição</li>
              <li>Complementos para equipamentos</li>
              <li>Kits de manutenção</li>
              <li>Adaptadores e conectores</li>
            </ul>
          </div>
          <div className="bg-ui-bg-subtle p-8 rounded-lg">
            <h2 className="text-xl-semi mb-4">Suporte Técnico</h2>
            <ul className="space-y-4">
              <li>Manutenção preventiva</li>
              <li>Assistência técnica especializada</li>
              <li>Treinamento e capacitação</li>
              <li>Suporte remoto</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}