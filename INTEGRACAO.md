# Sugestão de Integração com o Site Principal da Lavital

Para conectar o site principal da Lavital ao novo e-commerce da Mitaka Brasil, recomendamos adicionar um botão ou um banner de destaque que direcione os usuários para o subdomínio `https://mitaka.lavital.com.br`.

## Exemplo de Botão em HTML

Este é um exemplo simples de um botão que pode ser adicionado ao seu site. O estilo pode ser customizado para se alinhar com a identidade visual da Lavital.

```html
<a href="https://mitaka.lavital.com.br" target="_blank" class="botao-mitaka">
  Conheça a Mitaka Brasil
</a>

<style>
  .botao-mitaka {
    display: inline-block;
    padding: 12px 24px;
    background-color: #1E3A8A; /* Cor principal da Lavital */
    color: #FFFFFF;
    text-decoration: none;
    font-weight: bold;
    border-radius: 8px;
    transition: background-color 0.3s;
  }

  .botao-mitaka:hover {
    background-color: #3B82F6; /* Cor mais clara para hover */
  }
</style>
```

## Exemplo de Banner em HTML

Um banner pode ser mais chamativo e pode incluir o logo da Mitaka.

```html
<div class="banner-mitaka">
  <div class="banner-conteudo">
    <img src="/caminho/para/logo-mitaka.png" alt="Mitaka Logo" class="logo-mitaka">
    <h2>Tecnologia de Ponta em Microcirurgia</h2>
    <p>Conheça a linha completa de produtos Mitaka, agora no Brasil com a Lavital.</p>
    <a href="https://mitaka.lavital.com.br" target="_blank" class="botao-banner">
      Acessar Loja
    </a>
  </div>
</div>

<style>
  .banner-mitaka {
    background-image: url('/caminho/para/imagem-de-fundo.jpg');
    background-size: cover;
    padding: 40px;
    text-align: center;
    color: #FFFFFF;
  }

  .logo-mitaka {
    max-width: 150px;
    margin-bottom: 20px;
  }

  .botao-banner {
    display: inline-block;
    padding: 12px 24px;
    background-color: #0D9488; /* Cor da Mitaka */
    color: #FFFFFF;
    text-decoration: none;
    font-weight: bold;
    border-radius: 8px;
    transition: background-color 0.3s;
  }

  .botao-banner:hover {
    background-color: #0F766E;
  }
</style>
```

## Onde Adicionar

- **Header**: Um link ou botão no menu de navegação principal.
- **Página Inicial**: Um banner ou seção dedicada na página inicial para anunciar a parceria.
- **Página de Produtos/Marcas**: Se houver uma seção de marcas parceiras, adicione a Mitaka com um link para o e-commerce.
