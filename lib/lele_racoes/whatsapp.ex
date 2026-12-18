defmodule LeleRacoes.Whatsapp do
  @moduledoc """
  Links para a conversa da loja no WhatsApp.

  O link geral não aceita mensagem. O link com a mensagem do produto usa o
  número de `config/config.exs`.
  """

  @link_geral "https://wa.me/message/JHHYMNFOP7J7I1"

  def link_geral, do: @link_geral

  def link(mensagem) do
    case Application.get_env(:lele_racoes, :whatsapp) do
      nil -> @link_geral
      numero -> "https://wa.me/#{numero}?text=#{URI.encode(mensagem, &URI.char_unreserved?/1)}"
    end
  end

  def link_produto(produto, opcao \\ "")
  def link_produto(produto, ""), do: link(mensagem(produto.nome, produto))
  def link_produto(produto, opcao), do: link(mensagem("#{produto.nome}, #{opcao}", produto))

  defp mensagem(nome, produto), do: "Olá! Vocês têm #{nome}? (código #{produto.codigo})"
end
