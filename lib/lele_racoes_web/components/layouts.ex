defmodule LeleRacoesWeb.Layouts do
  @moduledoc """
  Estrutura HTML em volta das páginas.

  O arquivo `layouts/root.html.heex` tem o `<head>`, com fontes, CSS e JavaScript.
  """
  use LeleRacoesWeb, :html

  embed_templates "layouts/*"
end
