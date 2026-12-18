defmodule LeleRacoesWeb.Layouts do
  @moduledoc """
  Estrutura HTML em volta das páginas.

  O arquivo `layouts/root.html.heex` tem o `<head>`, com fontes e CSS.
  """
  use LeleRacoesWeb, :html

  embed_templates "layouts/*"

  @doc """
  Logo e menu do topo, iguais em todas as páginas.
  """
  def cabecalho(assigns) do
    ~H"""
    <header class="cabecalho">
      <a href={~p"/"} style="display: block; flex: none; border-radius: 50%"><img
        src={~p"/images/logo.png"}
        alt="Lele Rações, produtos em geral para o seu animal"
        style="display: block; width: clamp(96px, 10vw, 136px); aspect-ratio: 1 / 1"
      /></a>
      <nav class="menu" aria-label="Menu">
        <a href={~p"/produtos"}>Produtos</a>
        <a href={~p"/" <> "#mapa"}>Onde fica</a>
      </nav>
    </header>
    """
  end

  defp title(%{page_title: titulo}), do: "#{titulo} | Lele Rações"
  defp title(_assigns), do: "Lele Rações"
end
