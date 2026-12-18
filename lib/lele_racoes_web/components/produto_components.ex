defmodule LeleRacoesWeb.ProdutoComponents do
  @moduledoc """
  Peças usadas na página inicial e no catálogo.
  """
  use LeleRacoesWeb, :html

  attr :produto, :map, required: true
  attr :rest, :global

  def cartao(assigns) do
    ~H"""
    <a class="cartao" href={~p"/produtos/#{@produto.slug}"} {@rest}>
      <.figura produto={@produto} foto={@produto.foto} loading="lazy" />
      <span class="cartao-nome">{junto(@produto.nome)}</span>
      <span :if={resumo(@produto)} class="cartao-opcoes">{junto(resumo(@produto))}</span>
    </a>
    """
  end

  @doc """
  Foto do produto ou, quando não há foto, o desenho da categoria.
  """
  attr :produto, :map, required: true
  attr :foto, :string, required: true
  attr :alt, :string, default: ""
  attr :loading, :string, default: "eager"

  def figura(assigns) do
    ~H"""
    <span class={["figura", !@foto && "figura-desenho"]}>
      <img
        src={@foto || desenho(@produto.categoria)}
        alt={@alt}
        width="300"
        height="300"
        loading={@loading}
      />
    </span>
    """
  end

  def desenho(categoria), do: ~p"/images/categorias/#{categoria.id <> ".svg"}"

  @doc """
  Mantém o número e a unidade na mesma linha, como em "1,5 kg".
  """
  def junto(texto),
    do: String.replace(texto, ~r/(\d) (kg|g|ml|mg|mm|cm|m|litros?)\b/u, "\\1\u00A0\\2")

  defp resumo(%{opcoes: [%{nome: ""}]}), do: nil
  defp resumo(%{opcoes: [%{nome: nome}]}), do: nome

  defp resumo(%{opcoes: opcoes}) do
    {ultima, outras} = opcoes |> Enum.map(& &1.nome) |> List.pop_at(-1)
    ultima = String.replace(ultima, ~r/^(A granel|Caixa|Fardo|Pacote)/, &String.downcase/1)
    texto = Enum.join(outras, ", ") <> " ou " <> ultima
    if String.length(texto) <= 34, do: texto, else: "#{length(opcoes)} opções"
  end
end
