defmodule LeleRacoesWeb.ProdutoController do
  use LeleRacoesWeb, :controller

  alias LeleRacoes.Produtos

  def index(conn, _params) do
    render(conn, :index,
      page_title: "Produtos",
      produtos: Produtos.todos(),
      categorias: Produtos.categorias()
    )
  end

  def show(conn, %{"slug" => slug}) do
    case Produtos.buscar(slug) do
      nil ->
        conn
        |> put_status(:not_found)
        |> render(:nao_encontrado, page_title: "Produto não encontrado")

      %{slug: ^slug} = produto ->
        render(conn, :show,
          page_title: produto.nome,
          produto: produto,
          parecidos: Produtos.parecidos(produto, 4)
        )

      produto ->
        redirect(conn, to: ~p"/produtos/#{produto.slug}")
    end
  end
end
