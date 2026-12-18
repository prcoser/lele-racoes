defmodule LeleRacoesWeb.ProdutoControllerTest do
  use LeleRacoesWeb.ConnCase

  alias LeleRacoes.{Produtos, Whatsapp}

  test "GET /produtos lista todos os produtos visíveis", %{conn: conn} do
    html = conn |> get(~p"/produtos") |> html_response(200)

    assert length(String.split(html, ~s(class="cartao"))) - 1 == length(Produtos.todos())
    assert html =~ "Dog Chow"
  end

  test "todas as páginas de produto abrem", %{conn: conn} do
    for produto <- Produtos.todos() do
      assert conn |> get(~p"/produtos/#{produto.slug}") |> html_response(200) =~ produto.codigo
    end
  end

  test "todas as fotos e desenhos existem" do
    fotos = for p <- Produtos.todos(), o <- p.opcoes, o.foto, do: o.foto
    desenhos = for c <- Produtos.categorias(), do: "/images/categorias/#{c.id}.svg"

    for caminho <- fotos ++ desenhos do
      assert File.exists?("priv/static" <> caminho), "falta #{caminho}"
    end
  end

  test "um endereço antigo vai para o atual, pelo código", %{conn: conn} do
    assert conn |> get("/produtos/8-nome-antigo") |> redirected_to() =~
             "/produtos/8-racao-premier"
  end

  test "produto escondido ou inexistente dá 404", %{conn: conn} do
    assert conn |> get("/produtos/108-x") |> html_response(404) =~ "não está mais na lista"
    assert conn |> get("/produtos/999999") |> html_response(404)
  end

  test "a foto que falta conferir não aparece" do
    assert Produtos.buscar("279").foto == nil
  end

  test "a mensagem do WhatsApp leva o produto e a opção quando há número" do
    produto = Produtos.buscar("65")
    numero = Application.get_env(:lele_racoes, :whatsapp)
    on_exit(fn -> Application.put_env(:lele_racoes, :whatsapp, numero) end)

    Application.put_env(:lele_racoes, :whatsapp, nil)
    assert Whatsapp.link_produto(produto) == Whatsapp.link_geral()

    Application.put_env(:lele_racoes, :whatsapp, "5527999999999")

    "https://wa.me/5527999999999?text=" <> texto = Whatsapp.link_produto(produto, "20 kg")

    assert URI.decode(texto) ==
             "Olá! Vocês têm Ração Quatree Gourmet adultos raças pequenas, 20 kg? (código 65)"
  end
end
