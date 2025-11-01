import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Microscópios Cirúrgicos | Mitaka Brasil",
  description: "Explore nossa linha de microscópios cirúrgicos de alta precisão para procedimentos médicos.",
}

export default function MicroscopiosCirurgicos() {
  return (
    <div className="content-container py-6 relative">
      <div className="flex flex-col items-center">
        <h1 className="text-2xl-semi mb-4">Microscópios Cirúrgicos</h1>
        <p className="text-base-regular text-ui-fg-base text-center max-w-3xl mb-8">
          Nossa linha completa de microscópios cirúrgicos oferece a mais alta precisão e qualidade
          para procedimentos médicos, garantindo excelentes resultados cirúrgicos.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Product cards will be added here */}
        </div>
      </div>
    </div>
  )
}