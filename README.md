# WAVE Marketing — site institucional

Site da WAVE Marketing, agência de marketing de Sobradinho-DF que eu (Caio) tenho com meu sócio, o Brenno. Fiz como Projeto Final da disciplina **Desenvolvimento de Interfaces 2/2026** do UniCEUB, com o Prof. Dr. Felipe Batista da Silva.

- **Aluno:** Caio Portela Marques · RA 22605119 · ADS
- **Site no ar:** https://portelateam.github.io/wave-marketing/
- **Repositório:** https://github.com/portelateam/wave-marketing

## Prints

| Modo claro | Modo escuro |
|---|---|
| ![Hero no modo claro](docs/prints/01-hero.png) | ![Hero no modo escuro](docs/prints/14-hero-escuro.png) |
| ![Painel de acessibilidade](docs/prints/12-painel-acessibilidade.png) | ![Página de login](docs/prints/19-login.png) |

## O que tem no site

| Requisito do trabalho | Onde está |
|---|---|
| Cartões | Seção Serviços (6 cartões) e Pacotes (3 cartões) |
| Cartões explicativos | Seção "Como funciona" (3 passos numerados) |
| Abas de pesquisa | Seção Pesquisar: campo de busca que filtra 3 abas (Serviços, Nichos, Dúvidas) |
| Carrossel de imagens | Seção Trabalhos, com botão de pausar |
| Imagens | Logo, ilustração do hero e 3 ilustrações do carrossel, todas em SVG feitas para o projeto |
| Contato com formulário | Seção Contato, com validação, máscara de telefone e envio pelo WhatsApp |
| Modo claro/escuro | Botão de lua/sol no menu e no painel de acessibilidade |
| Aba de acessibilidade | Botão com o ícone de acessibilidade: tamanho do texto, alto contraste, destacar links, espaçamento e reduzir animações |
| Página de login | `login.html` (Área do cliente) |
| Rodapé | Final das duas páginas |

## Tecnologias

- HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 com variáveis (`--cor-fundo`, `--cor-link` etc.) para trocar o tema
- JavaScript puro, sem bibliotecas além do Bootstrap
- **Bootstrap 5.3** (grid, navbar, carrossel, abas, accordion, offcanvas, modal, validação de formulário)
- **Bootstrap Icons**
- Fontes **Sora** (títulos) e **Inter** (textos), salvas no projeto

Tudo fica dentro da pasta `assets/`, então o site funciona sem internet e no GitHub Pages sem configuração.

## Estrutura de pastas

```
wave-marketing/
├── index.html            página principal
├── login.html            área do cliente (login de demonstração)
├── README.md
└── assets/
    ├── css/style.css     identidade visual, temas e acessibilidade
    ├── js/
    │   ├── tema-inicial.js   aplica tema e preferências antes da página aparecer
    │   ├── script.js         tema, acessibilidade, busca, carrossel, formulário
    │   └── login.js          formulário de login
    ├── img/              logo, favicon e ilustrações SVG
    ├── fonts/            Sora e Inter (.woff2)
    └── vendor/           Bootstrap e Bootstrap Icons
```

## Identidade visual

| Cor | Hex | Uso |
|---|---|---|
| Azul profundo | `#0B1F3A` | Textos, fundo escuro, seção de contato |
| Azul onda | `#1F6FEB` | Cor da marca, ilustrações, destaque do pacote |
| Azul onda (texto) | `#1858C4` | Links e rótulos no modo claro (versão mais escura para passar na WCAG) |
| Azul céu | `#4DA3FF` | Links e destaques no modo escuro |
| Areia | `#F4EFE6` | Fundo das seções alternadas |
| Coral | `#FF6B4A` | Só nos botões de ação, sempre com texto azul profundo |

### Contraste medido (WCAG 2.1)

| Combinação | Contraste | Resultado |
|---|---|---|
| Azul profundo sobre branco | 16,52:1 | AAA |
| Azul profundo sobre areia | 14,42:1 | AAA |
| Azul onda `#1F6FEB` sobre areia | 4,05:1 | Reprovado para texto normal → troquei por `#1858C4` (5,67:1) |
| Texto branco sobre coral | 2,82:1 | Reprovado → botão coral usa texto azul profundo (5,86:1) |
| Areia sobre azul profundo (modo escuro) | 14,42:1 | AAA |
| Azul céu sobre azul profundo | 6,29:1 | AA |
| Borda dos campos de formulário | 3,82:1 | AA (mínimo de 3:1 para componentes) |

Também rodei o **axe-core** (ferramenta de auditoria de acessibilidade) nas duas páginas, nos temas claro, escuro e alto contraste: **0 violações** das regras WCAG 2.1 A e AA.

## Como rodar

1. Baixe ou clone o repositório:
   ```bash
   git clone https://github.com/portelateam/wave-marketing.git
   ```
2. Abra o `index.html` no navegador. Não precisa instalar nada.

Para publicar no GitHub Pages: **Settings → Pages → Branch: main / (root) → Save**.

## Passo a passo da construção

Cada etapa virou um commit, e o histórico mostra o site crescendo:

1. **Estrutura inicial.** Criei as pastas, copiei o Bootstrap, os ícones e as fontes para `assets/`, e defini a paleta da WAVE como variáveis CSS.
2. **Menu e hero.** Navbar do Bootstrap que vira menu recolhido no celular, logo com o W em forma de onda e a primeira dobra com a frase "Sua marca em movimento". Já aqui medi o coral: com texto branco dava 2,82:1, então o botão ficou com texto escuro.
3. **Serviços e cartões explicativos.** Seis cartões com ícone e três cartões numerados explicando como funciona o atendimento.
4. **Abas de pesquisa.** Campo de busca que filtra os itens das três abas ao mesmo tempo. A busca ignora acentos (função `normalizar`), mostra quantos itens sobraram em cada aba e avisa quando nada é encontrado.
5. **Carrossel e pacotes.** Carrossel do Bootstrap com legendas e um botão de pausa, porque conteúdo que se move sozinho precisa poder ser parado (WCAG 2.2.2). Pacotes Maresia, Onda e Maré, com o Onda em destaque.
6. **Contato e rodapé.** Formulário com validação do Bootstrap, máscara de telefone, contador de caracteres e mensagem de sucesso com link para continuar no WhatsApp. Como o site não tem servidor, o envio real acontece pelo WhatsApp.
7. **Modo claro/escuro.** O botão troca o atributo `data-tema` no `<html>` e o CSS troca só as variáveis de cor. A escolha fica salva no `localStorage`; na primeira visita o site segue o tema do sistema operacional.
8. **Painel de acessibilidade.** Offcanvas do Bootstrap com tamanho do texto (90% a 150%), alto contraste preto e amarelo, destacar links, espaçamento maior e reduzir animações. Se o sistema pede menos movimento (`prefers-reduced-motion`), essa opção já começa ligada.
9. **Login.** Página `login.html` com mostrar/esconder senha, "lembrar de mim", modal de "esqueci a senha" e um painel simples depois de entrar. É só demonstração: qualquer e-mail válido com senha de 6 caracteres entra, e o navegador guarda apenas o e-mail, nunca a senha.
10. **Testes e correções.** Tirei prints em computador e celular, rodei o axe-core e corrigi o que apareceu: o texto de ajuda do formulário ficava com 1,22:1 no alto contraste.

## Acessibilidade aplicada

- Link "Pular para o conteúdo" no topo, visível ao navegar pelo teclado
- Foco visível com contorno coral em todos os elementos clicáveis
- Textos alternativos descritivos nas imagens; ícones decorativos com `aria-hidden`
- `aria-label` nos botões que só têm ícone
- Rótulos (`label`) em todos os campos e mensagens de erro ligadas a eles
- Resultado da busca anunciado para leitor de tela (`aria-live`)
- Idioma da página declarado (`lang="pt-BR"`)

## Observações

- WhatsApp, e-mail e Instagram estão provisórios no objeto `CONFIG`, no começo do `script.js`.
- As imagens do carrossel são ilustrações. As fotos e vídeos reais dos trabalhos entram depois.
- Usei o Claude (Anthropic) como assistente para gerar e revisar código, medir contraste e escrever a documentação. Os detalhes estão no relatório do trabalho.
