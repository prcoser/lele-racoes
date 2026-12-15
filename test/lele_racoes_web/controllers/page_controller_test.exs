defmodule LeleRacoesWeb.PageControllerTest do
  use LeleRacoesWeb.ConnCase

  test "GET / mostra a página da loja", %{conn: conn} do
    html = conn |> get(~p"/") |> html_response(200)

    assert html =~ "A casa de ração do seu bairro"
    assert html =~ ~s(id="horario")
    assert html =~ ~s(id="mapa-ruas")
  end

  test "as fotos dos produtos abrem no caminho do CSV", %{conn: conn} do
    conn = get(conn, "/fotos/8.jpg")

    assert conn.status == 200
    assert get_resp_header(conn, "content-type") == ["image/jpeg"]
  end
end
