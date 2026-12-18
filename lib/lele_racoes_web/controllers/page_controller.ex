defmodule LeleRacoesWeb.PageController do
  use LeleRacoesWeb, :controller

  alias LeleRacoes.Produtos

  def home(conn, _params) do
    render(conn, :home,
      categorias: Produtos.categorias(),
      destaques: Produtos.destaques()
    )
  end
end
