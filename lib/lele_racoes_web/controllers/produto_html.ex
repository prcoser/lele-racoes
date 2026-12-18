defmodule LeleRacoesWeb.ProdutoHTML do
  @moduledoc """
  Páginas do catálogo: a lista e cada produto.
  """
  use LeleRacoesWeb, :html

  import LeleRacoesWeb.ProdutoComponents

  alias LeleRacoes.Whatsapp

  embed_templates "produto_html/*"

  defp medicamento?(produto), do: produto.categoria.id in ["farmacia", "antipulgas"]
end
