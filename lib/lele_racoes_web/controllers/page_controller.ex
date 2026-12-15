defmodule LeleRacoesWeb.PageController do
  use LeleRacoesWeb, :controller

  def home(conn, _params) do
    render(conn, :home)
  end
end
