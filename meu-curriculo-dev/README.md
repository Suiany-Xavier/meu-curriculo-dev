# Meu Currículo Dev

Currículo e portfólio pessoal de Suiany Xavier, desenvolvido com HTML, CSS e
JavaScript puro. O projeto apresenta trajetória, estudos, projetos e formas de
contato em uma interface responsiva e acessível.

![Testes](https://img.shields.io/badge/testes-3%2F3%20passando-brightgreen)
![HTML válido](https://img.shields.io/badge/HTML-válido-blue)
![Sem dependências](https://img.shields.io/badge/dependências-nenhuma-lightgrey)

## Demonstração

O projeto está publicado no GitHub Pages:

<https://suiany-xavier.github.io/meu-curriculo-dev/>

## Funcionalidades

- Layout responsivo para dispositivos móveis, tablets e desktops.
- Menu hamburger com drawer lateral animado em telas menores (fecha pelo botão,
  pelo fundo escuro, pela tecla `Escape` ou ao escolher um link).
- Seção de tecnologias agrupadas por área (linguagens, front-end, back-end,
  mobile e ferramentas).
- Tema claro e escuro com preferência salva no `localStorage`.
- Atualização automática do ano e do mês exibidos na página.
- Navegação por âncoras entre as seções do currículo.
- Destaque automático da seção visível na navegação lateral.
- Animações de entrada acionadas conforme o conteúdo aparece na tela.
- Microinterações de hover nos cards e botões.
- Favicon e metadados completos para compartilhamento em redes sociais.
- Foco visível para navegação por teclado.
- Suporte a `prefers-reduced-motion` (respeita preferência de animações do SO).
- Folha de estilos para impressão (`print.css`) que formata o currículo para papel A4.
- Content-Security-Policy via `<meta>` para proteção contra XSS.

## Estrutura

```text
.
├── index.html              # Página principal (entry point)
├── robots.txt              # Instruções para crawlers
├── social-preview.png      # Imagem de prévia para redes sociais (1200x630)
├── package.json            # Configuração do projeto e scripts
├── .htmlvalidate.json      # Regras de validação HTML
├── README.md
│
├── assets/
│   ├── css/
│   │   ├── styles.css      # Ponto de entrada dos estilos (imports)
│   │   ├── layout.css      # Variáveis, reset e estrutura de grid
│   │   ├── components.css  # Tipografia, componentes e microinterações
│   │   ├── responsive.css  # Breakpoints: ≤ 1100px, ≤ 400px e ultrawide
│   │   └── print.css       # Estilos de impressão (papel A4)
│   ├── js/
│   │   └── script.js       # Tema, datas, animações, nav ativa e menu mobile
│   └── img/
│       ├── favicon.svg     # Ícone da aba do navegador
│       └── social-preview.svg  # Arte-fonte usada para gerar o social-preview.png
│
└── tests/
    └── project.test.js     # Testes automatizados (Node.js test runner)
```

## Como executar localmente

O projeto não possui dependências de runtime nem etapa de build. É necessário
apenas um navegador e, para desenvolvimento local, um servidor HTTP simples.

Com Python instalado:

```bash
python3 -m http.server 4173
```

Depois, abra <http://localhost:4173> no navegador.

> **Nota**: abrir o `index.html` diretamente via `file://` pode apresentar
> comportamentos diferentes no carregamento de fontes. Prefira um servidor local.

## Testes automatizados

Os testes cobrem a persistência e alternância do tema, o preenchimento automático
das datas e os contratos estruturais de responsividade dos cards e da timeline.

Execute com:

```bash
# Usando o npm (requer Node.js via nvm ou sistema)
npm test

# Ou diretamente com Node.js
node --test tests/project.test.js
```

## Validação

```bash
# Validação HTML
npx --yes html-validate index.html

# Formatação
npx --yes prettier --check index.html assets/css/styles.css assets/css/layout.css assets/css/components.css assets/css/responsive.css assets/css/print.css assets/js/script.js .htmlvalidate.json

# Sintaxe JavaScript
node --check assets/js/script.js

# Verificar trailing whitespace no diff
git diff --check
```

## Segurança

- **Content-Security-Policy** via `<meta>` — protege contra XSS, restringe
  fontes externas apenas ao domínio necessário. Por isso não há `onclick`,
  `<script>` inline nem `style="..."`: todo JS fica em `script.js` e todo CSS
  em `assets/css/`.
- **`rel="noopener noreferrer"`** em todos os links externos — impede acesso
  ao `window.opener`.
- **`referrer` policy** configurada como `strict-origin-when-cross-origin`.
- **`robots.txt`** com instruções explícitas para crawlers.

## Acessibilidade

- A página declara `lang="pt-BR"` e utiliza landmarks semânticos (`<main>`,
  `<aside>`, `<nav>`, `<header>`, `<footer>`, `<section>`).
- Links e botões recebem foco visível com `:focus-visible`.
- Links externos em nova aba usam `rel="noopener noreferrer"`.
- Elementos exclusivamente decorativos usam `aria-hidden="true"`.
- O botão de tema informa seu estado com `aria-pressed`.
- O menu hamburger usa `aria-controls` e `aria-expanded` sincronizado com o
  estado real do menu, e fecha com a tecla `Escape`.
- Suporte a `prefers-reduced-motion` desabilitando animações quando solicitado.

## Estilos

O HTML carrega somente `styles.css`. Esse arquivo importa os blocos na ordem:

1. `layout.css` — variáveis CSS, reset, sidebar, cabeçalho e estrutura de grid.
2. `components.css` — hero, projetos, tecnologias, estudos, timeline, footer e
   hamburger.
3. `responsive.css` — adaptações para ≤ 1100px e ≤ 400px, além de ultrawide.
4. `print.css` — estilos de impressão para papel A4.

Ao alterar estilos, edite o arquivo responsável pelo bloco em questão.

## Publicação no GitHub Pages

1. Envie os arquivos deste diretório para o repositório `meu-curriculo-dev`.
2. No GitHub, abra **Settings > Pages**.
3. Selecione a branch de publicação e a pasta raiz (`/ (root)`).
4. Salve e aguarde a geração do endereço público.

Os valores de `canonical`, `og:url` e das imagens sociais em `index.html`
devem continuar apontando para o endereço público correto.

Ao alterar CSS ou JS, aumente o número de versão (`?v=6`) em `index.html` e nos
`@import` de `styles.css` para evitar que o navegador use arquivos antigos do
cache.

## Personalização

Para atualizar o conteúdo, edite `index.html`. Para alterar cores e identidade
visual, comece pelas variáveis no topo de `layout.css`. Os links de contato
(email, LinkedIn e GitHub) também ficam em `index.html`.

> **Privacidade**: o site não publica número de telefone. O contato é feito por
> email e LinkedIn.

### Imagem de prévia social

WhatsApp e LinkedIn não exibem SVG na prévia, por isso o site usa um PNG.
Depois de editar `assets/img/social-preview.svg`, gere o PNG novamente com o
Chrome em modo headless (na raiz do projeto):

```bash
google-chrome --headless --disable-gpu --hide-scrollbars \
  --window-size=1200,630 --screenshot=social-preview.png \
  "file://$PWD/assets/img/social-preview.svg"
```
