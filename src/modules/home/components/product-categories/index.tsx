import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  {
    title: "Microscópios Cirúrgicos",
    description: "MM77, MM90, MM51 - Alta resolução para supermicrocirurgia",
    icon: "🔬",
    slug: "microscopios",
  },
  {
    title: "Sistemas de Imagem",
    description: "PDE GEN3, HawkSight - Imagem fluorescente ICG",
    icon: "📸",
    slug: "sistemas-imagem",
  },
  {
    title: "Instrumentos Cirúrgicos",
    description: "EMI Instruments - Instrumentos de precisão",
    icon: "🔧",
    slug: "instrumentos",
  },
  {
    title: "Acessórios e Suporte",
    description: "UniARM, Estabilização, Suturas especializadas",
    icon: "⚙️",
    slug: "acessorios",
  },
]

const ProductCategories = () => {
  return (
    <div className="w-full py-16 bg-gray-50">
      <div className="content-container">
        <div className="text-center mb-12">
          <Heading level="h2" className="text-3xl font-bold text-gray-900 mb-4">
            Categorias de Produtos
          </Heading>
          <Text className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore nossa linha completa de equipamentos Mitaka para microcirurgia e supermicrocirurgia
          </Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <LocalizedClientLink
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group"
            >
              <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 p-6 h-full flex flex-col">
                <div className="text-4xl mb-4">{category.icon}</div>
                <Heading level="h3" className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                  {category.title}
                </Heading>
                <Text className="text-gray-600 flex-grow">
                  {category.description}
                </Text>
                <div className="mt-4 text-teal-600 font-medium group-hover:underline">
                  Ver produtos →
                </div>
              </div>
            </LocalizedClientLink>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductCategories
