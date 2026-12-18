defmodule LeleRacoes.Produtos do
  @moduledoc """
  Catálogo da loja, lido de `priv/produtos/produtos.csv` na compilação.

  As linhas com o mesmo código viram um produto só, com uma opção por linha.
  A foto só aparece quando a coluna "Situação" não termina em "conferir".
  """

  alias LeleRacoes.CSV

  @arquivo Path.expand("../../priv/produtos/produtos.csv", __DIR__)
  @external_resource @arquivo

  # {nome no CSV, identificador, outras palavras que o cliente pode buscar}
  @categorias [
    {"Ração para cães", "racao-caes", "cao cachorro"},
    {"Ração para gatos", "racao-gatos", "gato felino"},
    {"Petiscos e sachês", "petiscos", "biscoito comida umida"},
    {"Antipulgas e carrapatos", "antipulgas", "pulga carrapato remedio"},
    {"Farmácia", "farmacia", "remedio medicamento"},
    {"Banho e higiene", "higiene", "limpeza"},
    {"Areia para gatos", "areia", "gato granulado banheiro"},
    {"Coleiras e guias", "coleiras", "passeio"},
    {"Comedouros e bebedouros", "comedouros", "pote vasilha tigela"},
    {"Brinquedos", "brinquedos", "brinquedo"},
    {"Casinhas, roupas e transporte", "casinhas", "casa"},
    {"Pássaros", "passaros", "passarinho ave"},
    {"Roedores e coelhos", "roedores", "coelho hamster"},
    {"Peixes e aquário", "peixes", "peixe"},
    {"Galinhas, cavalos e criação", "criacao", "galinha cavalo boi porco"},
    {"Jardim e casa", "jardim", "planta horta"},
    {"Formigas, ratos e insetos", "pragas", "veneno formiga rato barata inseto"},
    {"Pesca e pipa", "pesca", "lazer"}
  ]

  # códigos que aparecem na página inicial
  @destaques ~w(65 617 8 116 649 157 330 106)

  categorias =
    for {{nome, id, termos}, ordem} <- Enum.with_index(@categorias),
        do: %{nome: nome, id: id, termos: termos, ordem: ordem}

  por_nome = Map.new(categorias, &{&1.nome, &1})

  sem_acento = fn texto ->
    texto
    |> String.normalize(:nfd)
    |> String.replace(~r/\p{Mn}/u, "")
    |> String.downcase()
  end

  produtos =
    @arquivo
    |> File.read!()
    |> CSV.ler()
    |> Enum.filter(&(&1["Mostrar no site"] == "sim"))
    |> Enum.group_by(& &1["Código"])
    |> Enum.map(fn {codigo, [primeira | _] = linhas} ->
      nome = primeira["Nome no site"]

      categoria =
        por_nome[primeira["Categoria"]] ||
          raise "produto #{codigo}: a categoria #{inspect(primeira["Categoria"])} não existe"

      opcoes =
        linhas
        |> Enum.map(fn linha ->
          foto = linha["Arquivo da foto"]
          conferir? = String.ends_with?(linha["Situação"], "conferir")
          %{nome: linha["Opção no site"], foto: if(foto != "" and not conferir?, do: "/" <> foto)}
        end)
        |> Enum.sort_by(&is_nil(&1.foto))
        |> Enum.uniq_by(& &1.nome)

      # mantém a ordem do CSV, com a melhor foto de cada opção repetida
      ordem = linhas |> Enum.map(& &1["Opção no site"]) |> Enum.uniq()
      opcoes = Enum.map(ordem, fn nome -> Enum.find(opcoes, &(&1.nome == nome)) end)
      busca = [nome, categoria.nome, categoria.termos, codigo | ordem] |> Enum.join(" ")

      %{
        codigo: codigo,
        nome: nome,
        slug:
          codigo <>
            "-" <> (sem_acento.(nome) |> String.replace(~r/[^a-z0-9]+/, "-") |> String.trim("-")),
        categoria: categoria,
        opcoes: opcoes,
        foto: Enum.find_value(opcoes, & &1.foto),
        busca: sem_acento.(busca)
      }
    end)
    |> Enum.sort_by(&{is_nil(&1.foto), &1.categoria.ordem, sem_acento.(&1.nome)})

  @produtos produtos
  @por_codigo Map.new(produtos, &{&1.codigo, &1})
  @lista_categorias categorias

  def todos, do: @produtos
  def categorias, do: @lista_categorias

  def destaques, do: for(codigo <- @destaques, p = @por_codigo[codigo], do: p)

  @doc """
  Acha o produto pelo código no começo do endereço, como em `8-racao-premier`.
  """
  def buscar(slug) do
    [codigo | _] = String.split(slug, "-", parts: 2)
    @por_codigo[codigo]
  end

  @doc """
  Outros produtos da mesma categoria, a partir do seguinte na lista.
  """
  def parecidos(produto, quantos) do
    {antes, [_ | depois]} =
      @produtos
      |> Enum.filter(&(&1.categoria.id == produto.categoria.id))
      |> Enum.split_while(&(&1.codigo != produto.codigo))

    Enum.take(depois ++ antes, quantos)
  end
end
