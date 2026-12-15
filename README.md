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

## Testes

```bash
mix test
```
