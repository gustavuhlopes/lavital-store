import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import MitakaInfo from "@modules/home/components/mitaka-info"
import ProductCategories from "@modules/home/components/product-categories"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Mitaka Brasil - Equipamentos de Microcirurgia | Lavital",
  description:
    "Loja oficial da Mitaka no Brasil. Microscópios cirúrgicos, sistemas de imagem fluorescente e equipamentos de supermicrocirurgia. Representação exclusiva Lavital.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <MitakaInfo />
      <ProductCategories />
      <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
