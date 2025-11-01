# 🏥 E-commerce Mitaka Brasil

**Representação oficial da Mitaka USA no Brasil em parceria com a Lavital Materiais Cirúrgicos**

Este projeto é um e-commerce completo desenvolvido em Next.js 15, TypeScript e Tailwind CSS, baseado no repositório `lavital-store` e otimizado para a linha de produtos Mitaka de equipamentos de microcirurgia.

---

## 📋 Sobre o Projeto

A Lavital tornou-se representante oficial da Mitaka no Brasil, e este e-commerce dedicado será hospedado no subdomínio `mitaka.lavital.com.br`. O projeto mantém a identidade visual da Lavital enquanto destaca os produtos e tecnologias da Mitaka.

### Principais Características

O e-commerce Mitaka Brasil oferece uma experiência completa de compra online com as seguintes funcionalidades:

- **Catálogo de produtos** com imagens, descrições detalhadas e preços
- **Sistema de carrinho de compras** com cálculo automático de totais
- **Processo de checkout** integrado com gateway de pagamento Stripe
- **Gerenciamento de contas de usuário** para acompanhamento de pedidos
- **Sistema de categorias** para organização dos produtos Mitaka
- **Otimização SEO** para melhor posicionamento nos mecanismos de busca
- **Design responsivo** que funciona perfeitamente em desktop, tablet e mobile
- **Integração com Medusa.js** para gerenciamento robusto do backend

---

## 🚀 Começando

### Pré-requisitos

Antes de iniciar, certifique-se de ter instalado em seu sistema:

- **Node.js** versão 18 ou superior ([Download](https://nodejs.org/))
- **Yarn** gerenciador de pacotes ([Instalação](https://yarnpkg.com/getting-started/install))
- **Medusa Server** rodando localmente ou em servidor remoto ([Documentação](https://docs.medusajs.com/))

### 1. Instalação das Dependências

Após clonar ou baixar o projeto, navegue até o diretório e instale as dependências:

```bash
cd mitaka-brasil
yarn install
```

Este comando instalará todas as bibliotecas necessárias definidas no `package.json`, incluindo Next.js, React, Tailwind CSS e as dependências do Medusa.

### 2. Configuração de Variáveis de Ambiente

O projeto utiliza variáveis de ambiente para configurações sensíveis e específicas do ambiente. Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.template .env.local
```

Edite o arquivo `.env.local` com suas configurações:

```env
# URL do backend Medusa (local ou produção)
NEXT_PUBLIC_MEDUSA_BACKEND_URL=http://localhost:9000

# Chave publicável do Medusa (obtenha no painel admin)
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_sua_chave_aqui

# Chave pública do Stripe para pagamentos (opcional)
NEXT_PUBLIC_STRIPE_KEY=pk_test_sua_chave_stripe

# URL base do site para SEO e sitemap
NEXT_PUBLIC_BASE_URL=https://mitaka.lavital.com.br

# Informações de contato da empresa
NEXT_PUBLIC_COMPANY_NAME=Mitaka Brasil - Lavital
NEXT_PUBLIC_COMPANY_EMAIL=contato@lavital.com.br
NEXT_PUBLIC_COMPANY_PHONE=+55 (XX) XXXX-XXXX
```

### 3. Executando o Servidor de Desenvolvimento

Para iniciar o servidor de desenvolvimento com hot-reload:

```bash
yarn dev
```

O site estará disponível em **[http://localhost:8000](http://localhost:8000)**. Qualquer alteração nos arquivos será automaticamente refletida no navegador.

---

## 📦 Build e Deploy

### Build de Produção

Para criar uma versão otimizada do projeto para produção:

```bash
yarn build
```

Este comando gera os arquivos estáticos e otimizados na pasta `.next`. Para executar o servidor em modo de produção:

```bash
yarn start
```

### Deploy em Vercel (Recomendado)

A Vercel é a plataforma recomendada para deploy de aplicações Next.js, oferecendo integração nativa e otimizações automáticas.

**Passos para deploy:**

1. Crie uma conta em [vercel.com](https://vercel.com)
2. Conecte seu repositório Git (GitHub, GitLab ou Bitbucket)
3. Configure as variáveis de ambiente no painel da Vercel
4. A Vercel fará o build e deploy automaticamente

### Configuração do Subdomínio

Para hospedar o site em `mitaka.lavital.com.br`:

1. **Na Vercel**: Vá em **Settings > Domains** e adicione `mitaka.lavital.com.br`
2. **No seu provedor de DNS**: Adicione um registro CNAME apontando para o domínio fornecido pela Vercel

Exemplo de configuração DNS:
```
Tipo: CNAME
Nome: mitaka
Valor: cname.vercel-dns.com
```

---

## 🎨 Identidade Visual

O projeto combina harmoniosamente as identidades visuais da Lavital e da Mitaka:

### Paleta de Cores

As cores foram cuidadosamente selecionadas e estão configuradas no arquivo `tailwind.config.js`:

**Cores Lavital:**
- Azul escuro: `#1E3A8A` (lavital-blue)
- Azul claro: `#3B82F6` (lavital-blue-light)
- Rosa: `#F0ABFC` (lavital-pink)
- Roxo: `#A855F7` (lavital-purple)

**Cores Mitaka:**
- Verde-azulado: `#0D9488` (mitaka-teal)
- Verde-azulado escuro: `#0F766E` (mitaka-teal-dark)
- Verde-azulado claro: `#5EEAD4` (mitaka-teal-light)
- Lima: `#84CC16` (mitaka-lime)
- Laranja: `#F97316` (mitaka-orange)

### Componentes Customizados

O projeto inclui componentes específicos para destacar a marca Mitaka:

- **Hero Section**: Banner principal com gradiente e call-to-action
- **MitakaInfo**: Seção informativa sobre os diferenciais da tecnologia Mitaka
- **ProductCategories**: Grid de categorias de produtos com ícones
- **StructuredData**: Dados estruturados para SEO (Schema.org)

---

## 📁 Estrutura do Projeto

A estrutura segue as melhores práticas do Next.js 15 com App Router:

```
mitaka-brasil/
├── src/
│   ├── app/                    # Rotas e layouts do Next.js
│   │   ├── [countryCode]/     # Rotas dinâmicas por país
│   │   └── layout.tsx         # Layout raiz
│   ├── modules/               # Módulos de funcionalidades
│   │   ├── home/             # Componentes da página inicial
│   │   ├── products/         # Componentes de produtos
│   │   ├── cart/             # Carrinho de compras
│   │   ├── checkout/         # Processo de checkout
│   │   ├── account/          # Gerenciamento de conta
│   │   └── layout/           # Header, footer e navegação
│   ├── lib/                  # Utilitários e hooks
│   └── styles/               # Estilos globais
├── public/                    # Arquivos estáticos
│   ├── images/               # Imagens e logos
│   └── robots.txt            # Configuração para crawlers
├── .env.template             # Template de variáveis de ambiente
├── tailwind.config.js        # Configuração do Tailwind CSS
├── next.config.js            # Configuração do Next.js
└── package.json              # Dependências do projeto
```

Para mais detalhes, consulte o arquivo `ESTRUTURA.md`.

---

## 🔗 Integração com o Site Principal da Lavital

Para direcionar visitantes do site principal da Lavital para o e-commerce Mitaka, você pode adicionar um botão ou banner de destaque.

### Exemplo de Botão HTML

```html
<a href="https://mitaka.lavital.com.br" target="_blank" class="botao-mitaka">
  Conheça a Mitaka Brasil
</a>

<style>
  .botao-mitaka {
    display: inline-block;
    padding: 12px 24px;
    background-color: #1E3A8A;
    color: #FFFFFF;
    text-decoration: none;
    font-weight: bold;
    border-radius: 8px;
    transition: background-color 0.3s;
  }

  .botao-mitaka:hover {
    background-color: #3B82F6;
  }
</style>
```

Para mais exemplos e sugestões de integração, consulte o arquivo `INTEGRACAO.md`.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído com tecnologias modernas e robustas:

- **[Next.js 15](https://nextjs.org/)** - Framework React com App Router e Server Components
- **[React 19](https://react.dev/)** - Biblioteca para interfaces de usuário
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[Medusa.js](https://medusajs.com/)** - Plataforma de e-commerce headless
- **[Stripe](https://stripe.com/)** - Gateway de pagamento
- **[@medusajs/ui](https://docs.medusajs.com/ui)** - Componentes de UI do Medusa

---

## 📄 Licença

Este projeto foi desenvolvido para uso exclusivo da Lavital Materiais Cirúrgicos como representante oficial da Mitaka no Brasil.

---

## 📞 Suporte

Para dúvidas ou suporte técnico, entre em contato:

- **Email**: contato@lavital.com.br
- **Site Lavital**: [https://www.lavital.com.br](https://www.lavital.com.br)
- **Site Mitaka USA**: [https://mitakausa.com](https://mitakausa.com)

---

## 🎯 Próximos Passos

Após configurar o projeto, recomendamos:

1. **Configurar o Medusa Server** com os produtos Mitaka
2. **Adicionar imagens dos produtos** em alta qualidade
3. **Configurar o gateway de pagamento** Stripe
4. **Testar o fluxo completo** de compra
5. **Configurar o domínio** `mitaka.lavital.com.br`
6. **Realizar testes de SEO** e performance
7. **Adicionar integração** com o site principal da Lavital

---

**Desenvolvido com ❤️ para Lavital e Mitaka Brasil**
