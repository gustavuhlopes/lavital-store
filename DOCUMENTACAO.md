# 📚 Documentação Completa - E-commerce Mitaka Brasil

## 🌟 Visão Geral

O E-commerce Mitaka Brasil é uma plataforma de comércio eletrônico moderna e robusta, desenvolvida especificamente para a representação oficial da Mitaka USA no Brasil através da Lavital Materiais Cirúrgicos. O projeto utiliza tecnologias de ponta para oferecer uma experiência de compra excepcional para equipamentos de microcirurgia.

### Tecnologias Principais

- **Frontend**: Next.js 15 com TypeScript
- **Estilização**: Tailwind CSS
- **Backend**: Medusa.js
- **Pagamentos**: Stripe
- **Gerenciamento de Estado**: React Context
- **UI Components**: HeadlessUI, Radix UI

## 🏗️ Estrutura do Projeto

### Diretórios e Arquivos Principais

```
mitaka-brasil/
├── public/          # Arquivos estáticos
├── src/            
│   ├── app/         # Rotas e páginas da aplicação
│   ├── lib/         # Utilitários e configurações
│   ├── modules/     # Componentes modulares
│   ├── styles/      # Estilos globais
│   └── types/       # Definições de tipos TypeScript
```

### 📄 Arquivos na Raiz

1. **package.json**
   - Define as dependências do projeto
   - Scripts de desenvolvimento (`dev`, `build`, `start`)
   - Metadados do projeto como nome, versão e autor
   - Configuração das principais dependências:
     - Next.js 15 para o framework
     - HeadlessUI/Radix para componentes de UI
     - Medusa.js SDK para integração com backend
     - Stripe para processamento de pagamentos

2. **next.config.js**
   - Configurações do Next.js
   - Definição de domínios de imagens permitidos
   - Configurações de otimização
   - Configurações de redirects e rewrites

3. **tsconfig.json**
   - Configurações do TypeScript
   - Aliases de importação
   - Configurações de compilação
   - Definições de paths

4. **tailwind.config.js**
   - Configuração do Tailwind CSS
   - Temas personalizados
   - Plugins utilizados
   - Configurações de cores e estilos base

5. **next-sitemap.js**
   - Configuração de geração do sitemap
   - URLs excluídos
   - Prioridades de indexação

### 📁 Diretório /src

#### /app
1. **layout.tsx**
   - Layout principal da aplicação
   - Providers globais
   - Componentes de navegação
   - Configurações de meta tags

2. **[countryCode]/**
   - Rotas dinâmicas por país
   - Estrutura:
     - **(checkout)/** - Processo de checkout
     - **(main)/** - Páginas principais
       - `page.tsx` - Página inicial
       - `account/` - Gerenciamento de conta
       - `cart/` - Carrinho de compras
       - `categories/` - Listagem de categorias
       - `products/` - Catálogo de produtos

#### /lib

1. **config.ts**
   - Configurações globais da aplicação
   - URLs do backend
   - Chaves de API
   - Configurações de região

2. **constants.tsx**
   - Constantes utilizadas em toda aplicação
   - Enums
   - Tipos de produtos
   - Estados de pedido

3. **/context**
   - `modal-context.tsx`: Gerenciamento de modais
   - Outros contextos para estado global

4. **/data**
   - Funções de acesso à API
   - Handlers para:
     - `cart.ts`: Operações do carrinho
     - `categories.ts`: Gerenciamento de categorias
     - `collections.ts`: Coleções de produtos
     - `customer.ts`: Dados do cliente
     - `orders.ts`: Pedidos
     - `products.ts`: Produtos
     - `regions.ts`: Regiões e países
     - `variants.ts`: Variantes de produtos

5. **/hooks**
   - `use-in-view.tsx`: Hook para detectar elementos visíveis
   - `use-toggle-state.tsx`: Hook para estados toggle

6. **/util**
   - Funções utilitárias:
     - `compare-addresses.ts`: Comparação de endereços
     - `get-percentage-diff.ts`: Cálculo de diferenças percentuais
     - `get-product-price.ts`: Formatação de preços
     - `money.ts`: Formatação de moeda
     - `product.ts`: Helpers para produtos

#### /modules

1. **/account**
   - Componentes para gerenciamento de conta
   - Login/Registro
   - Perfil do usuário
   - Endereços
   - Templates de conta

2. **/cart**
   - Componentes do carrinho
   - Resumo de compras
   - Items do carrinho
   - Preview do carrinho

3. **/checkout**
   - Processo de checkout
   - Formulários de endereço
   - Seleção de frete
   - Integração com pagamento

4. **/common**
   - Componentes reutilizáveis
   - Botões
   - Inputs
   - Cards
   - Modais

5. **/products**
   - Listagem de produtos
   - Detalhes do produto
   - Galeria de imagens
   - Seleção de variantes

#### /styles

1. **globals.css**
   - Estilos globais
   - Configurações do Tailwind
   - Variáveis CSS
   - Reset de estilos

#### /types

1. **global.ts**
   - Tipos TypeScript globais
   - Interfaces comuns
   - Types reutilizáveis

2. **icon.ts**
   - Tipos para ícones
   - Interfaces de componentes de ícone

### Módulos Principais

1. **Account (`/modules/account`)**
   - Gerenciamento de conta do usuário
   - Login/Registro
   - Perfil do usuário
   - Endereços

2. **Cart (`/modules/cart`)**
   - Carrinho de compras
   - Itens do carrinho
   - Resumo do pedido

3. **Checkout (`/modules/checkout`)**
   - Processo de finalização de compra
   - Integração com pagamentos
   - Confirmação do pedido

4. **Products (`/modules/products`)**
   - Listagem de produtos
   - Detalhes do produto
   - Filtros e busca

5. **Categories (`/modules/categories`)**
   - Navegação por categorias
   - Filtros de produtos

## 🚀 Como Iniciar o Projeto

### Requisitos do Sistema

- Node.js 18+
- Yarn package manager
- Medusa Server (local ou remoto)

### Passos para Instalação

1. **Clone o repositório**
   ```bash
   git clone [URL_DO_REPOSITORIO]
   cd mitaka-brasil
   ```

2. **Instale as dependências**
   ```bash
   yarn install
   ```

3. **Configure as variáveis de ambiente**
   - Crie um arquivo `.env.local` na raiz do projeto
   - Configure as variáveis necessárias:
     ```env
     NEXT_PUBLIC_MEDUSA_BACKEND_URL=seu_backend_url
     NEXT_PUBLIC_STRIPE_KEY=sua_stripe_key
     ```

4. **Inicie o servidor de desenvolvimento**
   ```bash
   yarn dev
   ```
   O projeto estará disponível em `http://localhost:8000`

### Scripts Disponíveis

- `yarn dev`: Inicia o servidor de desenvolvimento
- `yarn build`: Gera a build de produção
- `yarn start`: Inicia o servidor de produção
- `yarn lint`: Executa a verificação de linting
- `yarn analyze`: Analisa o bundle da aplicação

## 📦 Estrutura de Módulos

### Lib (`/src/lib`)

- **config.ts**: Configurações globais
- **constants.tsx**: Constantes da aplicação
- **context/**: Contextos React
- **data/**: Funções de acesso a dados
- **hooks/**: Hooks personalizados
- **util/**: Funções utilitárias

### Módulos (`/src/modules`)

Cada módulo segue uma estrutura consistente:

```
module/
├── components/    # Componentes específicos do módulo
├── templates/     # Templates de página
└── index.tsx     # Ponto de entrada do módulo
```

## 🔒 Autenticação e Integração com Medusa.js

### Configuração do Medusa.js

O sistema utiliza o Medusa.js como backend de e-commerce, configurado em `src/lib/config.ts`:

```typescript
import Medusa from "@medusajs/js-sdk"

let MEDUSA_BACKEND_URL = "http://localhost:9000"

if (process.env.MEDUSA_BACKEND_URL) {
  MEDUSA_BACKEND_URL = process.env.MEDUSA_BACKEND_URL
}

export const sdk = new Medusa({
  baseUrl: MEDUSA_BACKEND_URL,
  debug: process.env.NODE_ENV === "development",
  publishableKey: process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
})
```

### Sistema de Autenticação

O sistema utiliza autenticação baseada em tokens JWT através do Medusa.js. O fluxo de autenticação inclui:

1. **Login/Registro de usuário**
   - Implementado em `/modules/account/components/login`
   - Validação de credenciais
   - Criação de conta com confirmação de email

2. **Gerenciamento de sessão**
   - Tokens JWT armazenados com segurança
   - Refresh tokens para renovação automática
   - Logout com limpeza de sessão

3. **Proteção de rotas**
   - Middleware de autenticação
   - Redirecionamento de rotas protegidas
   - Verificação de permissões

4. **Renovação automática de tokens**
   - Refresh token rotation
   - Validação de expiração
   - Renovação transparente ao usuário

## 🛍️ Fluxo de Compra e Integração de Dados

### API de Produtos

O sistema utiliza Server Actions do Next.js para comunicação com o backend Medusa.js. Exemplo da implementação em `src/lib/data/products.ts`:

```typescript
"use server"

import { sdk } from "@lib/config"
import { sortProducts } from "@lib/util/sort-products"
import { HttpTypes } from "@medusajs/types"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

export const listProducts = async ({
  pageParam = 1,
  queryParams,
  countryCode,
  regionId,
}: {
  pageParam?: number
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductListParams
  countryCode?: string
  regionId?: string
})
```

### Fluxo Completo de Compra

1. **Navegação e Seleção**
   - Busca de produtos com filtros avançados
   - Sistema de categorização hierárquica
   - Filtragem por atributos específicos
   - Preview rápido de produtos
   - Adição ao carrinho com seleção de variantes

2. **Carrinho de Compras**
   - Visualização em tempo real dos itens
   - Atualização dinâmica de quantidades
   - Cálculo automático de totais
   - Aplicação de cupons de desconto
   - Estimativa de frete por CEP
   - Persistência do carrinho entre sessões

3. **Processo de Checkout**
   - Checkout em etapas ou página única
   - Formulário inteligente de endereço
   - Múltiplas opções de frete
   - Integração com gateway Stripe
   - Confirmação em tempo real
   - Notificações por email

## 📱 Responsividade

O projeto é totalmente responsivo, adaptando-se a diferentes tamanhos de tela:

- Desktop (> 1024px)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🔍 SEO

O projeto inclui otimizações SEO através de:

- Meta tags dinâmicas
- Sitemap XML automático
- URLs amigáveis
- Schema.org markup
- Open Graph tags

## 🛠️ Manutenção e Suporte

### Atualizações

Para manter o projeto atualizado:

1. Verifique atualizações de dependências:
   ```bash
   yarn upgrade-interactive --latest
   ```

2. Execute os testes após atualizações:
   ```bash
   yarn test
   ```

### Problemas Comuns

1. **Erro de conexão com Medusa**
   - Verifique as variáveis de ambiente
   - Confirme se o servidor Medusa está rodando

2. **Problemas de build**
   - Limpe a cache: `yarn clean`
   - Reinstale as dependências

## 📊 Monitoramento

O projeto inclui:

- Logs de erro
- Métricas de performance
- Rastreamento de usuário
- Analytics de e-commerce

## 🔐 Segurança

- HTTPS forçado
- Proteção contra CSRF
- Rate limiting
- Sanitização de inputs
- Validação de dados

## 📈 Performance

O projeto utiliza várias otimizações:

- Image optimization
- Code splitting
- Lazy loading
- Caching
- Server-side rendering

## 🌐 Internacionalização

O sistema suporta múltiplos idiomas e regiões através de:

- Rotas dinâmicas por país
- Formatação de moeda
- Traduções
- Adaptação de conteúdo

## 🤝 Contribuição

Para contribuir com o projeto:

1. Crie um fork
2. Crie uma branch para sua feature
3. Faça commit das mudanças
4. Push para a branch
5. Crie um Pull Request

## 📝 Licença

Este projeto está sob a licença especificada no arquivo `LICENSE`.