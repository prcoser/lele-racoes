# Lele Rações

Site da Lele Rações, loja de ração e produtos para animais na Morada da Barra, em Vila Velha (ES).

É uma página única feita com Phoenix, sem banco de dados.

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
| `lib/lele_racoes_web/components/layouts/root.html.heex` | Título, fontes e arquivos carregados no `<head>` |
| `priv/static/assets/css/app.css` | Animações e efeitos ao passar o mouse |
| `priv/static/assets/js/mapa.js` | Mapa interativo e caminho de patinhas |
| `priv/static/assets/js/horario.js` | Aviso "Aberto agora" |
| `priv/static/images/` | Logo e ícone da aba |
| `priv/produtos/produtos.csv` | Lista de produtos da loja |
| `priv/produtos/produtos_com_fotos.xlsx` | A mesma lista, com as fotos dentro da planilha |
| `priv/static/fotos/` | Fotos dos produtos |

## Produtos

Cada linha do `produtos.csv` é uma apresentação ou um sabor. O mesmo código pode aparecer em várias linhas.

A coluna "Arquivo da foto" já tem o caminho da imagem no site. O valor `fotos/8.jpg` abre em `/fotos/8.jpg`.

Antes de mostrar uma foto no site:

- Confira as linhas com a situação "Encontrada pelo nome, conferir".
- Peça a autorização ou a imagem oficial ao fabricante. A coluna "Fonte da foto" diz de onde cada foto veio.

## Testes

```bash
mix test
```
