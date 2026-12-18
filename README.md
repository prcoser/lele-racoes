# Lele Rações

Site da Lele Rações, loja de ração e produtos para animais na Morada da Barra, em Vila Velha (ES).

O site tem a página inicial e um catálogo de produtos. É feito com Phoenix, sem banco de dados.

## Rodar no seu computador

Você precisa do Elixir. No Mac, instale com o Homebrew:

```bash
brew install elixir
```

Na primeira vez, baixe os pacotes do projeto:

```bash
mix setup
```

Ligue o site e abra <http://localhost:4000>:

```bash
mix phx.server
```

Quando você salva um arquivo, o navegador atualiza sozinho. Para desligar, aperte `Ctrl+C` duas vezes.

## Onde fica cada coisa

| Arquivo | O que tem |
| --- | --- |
| `lib/lele_racoes_web/controllers/page_html/home.html.heex` | Textos, seções, links e horários da página |
| `lib/lele_racoes_web/controllers/produto_html/` | Lista de produtos e página de cada produto |
| `lib/lele_racoes/produtos.ex` | Categorias, destaques da página inicial e leitura do CSV |
| `config/config.exs` | Número do WhatsApp da loja |
| `lib/lele_racoes_web/components/layouts/root.html.heex` | Título, fontes e arquivos carregados no `<head>` |
| `priv/static/assets/css/app.css` | Estilos do catálogo, animações e efeitos ao passar o mouse |
| `priv/static/assets/js/mapa.js` | Mapa interativo e caminho de patinhas |
| `priv/static/assets/js/horario.js` | Aviso "Aberto agora" |
| `priv/static/assets/js/catalogo.js` | Busca e filtros do catálogo |
| `priv/static/assets/js/produto.js` | Troca de foto e de mensagem na página do produto |
| `priv/static/images/` | Logo, ícone da aba e desenhos das categorias |
| `priv/produtos/produtos.csv` | Lista de produtos da loja |
| `priv/produtos/produtos_com_fotos.xlsx` | A lista original, com as fotos dentro da planilha. O site não lê este arquivo. |
| `priv/static/fotos/` | Fotos dos produtos |

## Produtos

O site lê o `produtos.csv`. Cada linha é uma apresentação ou um sabor. As linhas com o mesmo código viram uma página só, com as opções para o cliente escolher.

| Coluna | Para que serve |
| --- | --- |
| Código, Produto, Apresentação | Dados originais da loja. O site usa só o código. |
| Nome no site | Nome que o cliente vê. Repita o mesmo nome nas linhas do mesmo código. |
| Opção no site | Tamanho, cor ou sabor. Deixe vazia se houver uma opção só. |
| Categoria | Precisa ser igual a uma das categorias de `lib/lele_racoes/produtos.ex`. |
| Mostrar no site | `sim` ou `não`. Use `não` para o que acabou ou saiu de linha. |
| Arquivo da foto | Caminho da imagem. O valor `fotos/8.jpg` abre em `/fotos/8.jpg`. |
| Situação | Se terminar em "conferir", o site usa o desenho da categoria no lugar da foto. |

Para incluir uma foto, salve a imagem em `priv/static/fotos/`, preencha "Arquivo da foto" e escreva "Foto da loja" em "Situação".

Antes de publicar o site, peça a autorização ou a imagem oficial ao fabricante. A coluna "Fonte da foto" diz de onde cada foto veio.

## WhatsApp

O número da loja fica em `config/config.exs`, só com dígitos, com 55 e o DDD. Depois de trocar o número, ligue o site de novo. Sem o número, os botões abrem a conversa da loja, mas a mensagem não leva o nome do produto.

## Testes

```bash
mix test
```
