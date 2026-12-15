defmodule LeleRacoesWeb.PageControllerTest do
  use LeleRacoesWeb.ConnCase

  test "GET / mostra a página da loja", %{conn: conn} do
    html = conn |> get(~p"/") |> html_response(200)

    assert html =~ "A casa de ração do seu bairro"
    assert html =~ ~s(id="horario")
    assert html =~ ~s(id="mapa-ruas")
  end
end
