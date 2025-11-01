import { Button, Heading } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-gradient-to-br from-teal-50 via-blue-50 to-white">
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6 px-4">
        <div className="max-w-4xl">
          <Heading
            level="h1"
            className="text-4xl md:text-5xl leading-tight text-teal-800 font-bold mb-4"
          >
            Mitaka Brasil
          </Heading>
          <Heading
            level="h2"
            className="text-2xl md:text-3xl leading-relaxed text-gray-700 font-normal mb-6"
          >
            Tecnologia de Ponta em Microcirurgia
          </Heading>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Representação oficial da Mitaka USA no Brasil. Microscópios cirúrgicos de alta resolução, 
            sistemas de imagem fluorescente e equipamentos para supermicrocirurgia.
          </p>
        </div>
        <div className="flex gap-4 flex-wrap justify-center">
          <LocalizedClientLink href="/store">
            <Button 
              variant="primary" 
              size="large"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3"
            >
              Ver Produtos
            </Button>
          </LocalizedClientLink>
          <a
            href="https://mitakausa.com"
            target="_blank"
            rel="noreferrer"
          >
            <Button 
              variant="secondary" 
              size="large"
              className="px-8 py-3"
            >
              Sobre a Mitaka
            </Button>
          </a>
        </div>
        <div className="mt-8 text-sm text-gray-500">
          <p>Parceria exclusiva com <strong className="text-teal-700">Lavital Materiais Cirúrgicos</strong></p>
        </div>
      </div>
    </div>
  )
}

export default Hero
