# WAVE Marketing — site institucional

Site da WAVE Marketing, agência de vídeo, drone e tráfego pago de Sobradinho-DF que eu (Caio Portela) tenho com meu sócio, o Brenno. Fiz como Projeto Final da disciplina **Desenvolvimento de Interfaces 2/2026** do UniCEUB.

- **Site no ar:** https://portelateam.github.io/wave-marketing/
- **Área do cliente:** https://portelateam.github.io/wave-marketing/login.html

## Prints

| Modo claro | Modo escuro |
|---|---|
| ![Hero no modo claro](docs/prints/01-hero.png) | ![Hero no modo escuro](docs/prints/14-hero-escuro.png) |
| ![Serviços](docs/prints/02-servicos.png) | ![Pacotes](docs/prints/07-pacotes.png) |
| ![Painel de acessibilidade](docs/prints/12-painel-acessibilidade.png) | ![Área do cliente](docs/prints/19-login.png) |

## Versões

O histórico de commits mostra as duas versões do site.

- **Versão 1** (12 primeiros commits): atendeu todos os requisitos do trabalho com um layout simples, seções centralizadas e cartões iguais.
- **Versão 2** (a partir de "Separa o JavaScript em módulos"): depois de uma revisão crítica do site, refiz a identidade visual para ele parecer da WAVE e não de um modelo pronto. O que mudou:
  - hero no azul profundo com a **onda** desenhada em SVG, que virou o grafismo da marca e reaparece na linha do tempo, nos pacotes e no rodapé;
  - serviços em blocos de pesos diferentes, com o tipo de cliente de cada um;
  - a pesquisa passou a partir do problema do cliente ("Qual é o desafio da sua empresa hoje?");
  - seção nova sobre os sócios;
  - carrossel com os formatos de entrega, deixando claro que não são trabalhos de clientes;
  - formulário que abre o WhatsApp com a mensagem pronta, em vez de dizer que os dados foram "recebidos";
  - CSS dividido em três arquivos e JavaScript separado em um arquivo por funcionalidade.

## O que tem no site

| Requisito do trabalho | Onde está |
|---|---|
| Cartões | Serviços (3 blocos) e Pacotes (3 cartões) |
| Cartões explicativos | Linha do tempo "Do primeiro papo ao anúncio no ar" e o resumo do relatório no cartão de tráfego pago |
| Abas de pesquisa | "Qual é o desafio da sua empresa hoje?": busca com sugestões que filtra 3 abas (Serviços, Segmentos, Dúvidas) |
| Carrossel de imagens | "O que você recebe", com indicadores nomeados e botão de pausar |
| Imagens | Logo, favicon e ilustrações SVG feitas para o projeto |
| Contato com formulário | "Peça o diagnóstico gratuito", com validação e envio pelo WhatsApp |
| Modo claro/escuro | Botão de lua/sol no menu e no painel de acessibilidade |
| Aba de acessibilidade | Tamanho do texto, alto contraste, destacar links, espaçamento e reduzir animações |
| Página de login | `login.html` (área do cliente de demonstração) |
| Rodapé | Final das duas páginas |

## Tecnologias

- HTML5 semântico e ARIA onde o HTML sozinho não basta
- CSS3 com variáveis para cor, espaçamento, raio e tipografia, e `clamp()` para os títulos se ajustarem à tela
- JavaScript puro, em arquivos separados por funcionalidade. Os arquivos são carregados com `<script>` comuns (sem `import`/`export`) e cada um adiciona suas funções ao objeto global `WAVE`, que guarda também as configurações compartilhadas
- **Bootstrap 5.3.9** (grid, navbar, abas, accordion, carrossel, offcanvas, modal, validação)
- **Bootstrap Icons 1.13.2**
- Fontes **Sora** (títulos, fonte da marca) e **DM Sans** (textos), salvas no projeto

Tudo fica dentro de `assets/`, então o site funciona sem internet e abrindo o `index.html` direto do computador.

## Estrutura de pastas

```
wave-marketing/
├── index.html                página principal
├── login.html                área do cliente (demonstração)
└── assets/
    ├── css/
    │   ├── base.css          tokens da marca, fontes, tipografia, botões, foco
    │   ├── componentes.css   um bloco por seção, na ordem da página
    │   └── temas.css         modo escuro, alto contraste e opções do painel
    ├── js/
    │   ├── tema-inicial.js   aplica tema e preferências antes da página aparecer
    │   ├── config.js         contatos e funções compartilhadas (WAVE.salvar, WAVE.ler...)
    │   ├── tema.js           modo claro/escuro
    │   ├── acessibilidade.js painel de acessibilidade
    │   ├── pesquisa.js       abas de pesquisa
    │   ├── carrossel.js      pausa e movimento reduzido
    │   ├── formulario.js     validação, máscara e WhatsApp
    │   ├── main.js           inicia os módulos
    │   └── login.js          login de demonstração
    ├── img/                  logo, favicon, onda e ilustrações SVG
    ├── fonts/                Sora e DM Sans (.woff2)
    └── vendor/               Bootstrap e Bootstrap Icons
```

## Identidade visual

| Cor | Hex | Uso |
|---|---|---|
| Azul profundo | `#0B1F3A` | Hero, seção dos sócios, rodapé, textos |
| Azul onda | `#1F6FEB` | A onda, ícones e detalhes gráficos |
| Azul onda (texto) | `#1858C4` | Links no modo claro (versão escurecida para passar na WCAG) |
| Azul céu | `#4DA3FF` | Links e destaques sobre fundo escuro |
| Areia | `#F4EFE6` | Fundo de algumas seções e do formulário |
| Coral | `#FF6B4A` | Só botões de ação, sempre com texto azul profundo |

### Contraste medido (WCAG 2.1)

| Combinação | Contraste | Resultado |
|---|---|---|
| Azul profundo sobre branco | 16,52:1 | AAA |
| Azul profundo sobre areia | 14,42:1 | AAA |
| Azul onda `#1F6FEB` sobre areia | 4,05:1 | Reprovado para texto → `#1858C4` (5,67:1) |
| Texto branco sobre coral | 2,82:1 | Reprovado → botão coral com texto azul profundo (5,86:1) |
| Texto `#C9D3E2` sobre azul profundo | 11,1:1 | AAA |
| Azul céu sobre azul profundo | 6,29:1 | AA |
| Borda dos campos `#77839A` sobre branco | 3,82:1 | AA (componentes pedem 3:1) |

## Testes

Todos feitos em 01/12/2026 no Google Chrome, automatizados com o Playwright.

| Teste | Como | Resultado |
|---|---|---|
| Auditoria axe-core 4.14 (WCAG 2.0 A/AA e 2.1 AA) | 2 páginas × computador (1366 px) e celular (390 px) × temas claro, escuro e alto contraste = 12 combinações | 0 violações. O axe deixou para revisão manual o contraste da linha do tempo, por causa da imagem de fundo da onda; medido à mão: menor valor 6,11:1 |
| Espaçamento de texto (WCAG 1.4.12) | Altura de linha 1,5, 0,12em entre letras, 0,16em entre palavras e 2em após parágrafos, nas 2 páginas e 2 larguras | Nenhum texto cortado ou sobreposto e nenhuma rolagem horizontal |
| Navegação por teclado | Tab pela página inteira (47 elementos), Enter, Espaço, setas e Esc nos componentes | Aprovado depois da correção do contorno de foco nos links do menu (commit "Garante o contorno de foco nos links do menu") |
| Celular | Prints em 390 px, menu recolhido e formulário | Aprovado |

## Como rodar

```bash
git clone https://github.com/portelateam/wave-marketing.git
```

Depois é só abrir o `index.html` no navegador. Para publicar: **Settings → Pages → Branch: main / (root)**.

## Decisões que vale saber

- **Formulário sem servidor.** O site é estático, então o formulário não guarda nada. Ele valida, monta a mensagem e abre o WhatsApp; o botão se chama "Continuar no WhatsApp" para a pessoa saber o que vai acontecer.
- **Login de demonstração.** Qualquer e-mail válido com senha de 6 caracteres entra. Só o e-mail fica guardado no navegador, nunca a senha. A própria página avisa isso.
- **Um único movimento automático.** A onda do hero é desenhada uma vez ao carregar. O carrossel tem botão de pausa e para sozinho se a pessoa pedir menos animação (pelo painel ou pelo sistema).
- **Contatos provisórios.** WhatsApp, e-mail e Instagram ficam em `assets/js/config.js`.

## Uso de IA

Usei o Claude (Anthropic) como assistente para gerar e revisar o código, medir contraste, rodar os testes e escrever a documentação. Uma revisão crítica feita com outra IA orientou a versão 2. As decisões sobre a marca, o público, os pacotes e o conteúdo foram minhas e do meu sócio.
