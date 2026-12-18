defmodule LeleRacoes.CSV do
  @moduledoc """
  Leitura de CSV separado por vírgulas, com aspas opcionais.
  """

  @doc """
  Devolve uma lista de mapas. As chaves são os nomes das colunas.
  """
  def ler(texto) do
    [colunas | linhas] =
      texto
      |> String.trim_leading("﻿")
      |> linhas([], [], "")

    for linha <- linhas, linha != [""], do: colunas |> Enum.zip(linha) |> Map.new()
  end

  defp linhas("", prontas, [], ""), do: Enum.reverse(prontas)
  defp linhas("", prontas, campos, campo), do: linhas("\n", prontas, campos, campo)
  defp linhas("\"" <> resto, prontas, campos, ""), do: aspas(resto, prontas, campos, "")

  defp linhas("," <> resto, prontas, campos, campo),
    do: linhas(resto, prontas, [campo | campos], "")

  defp linhas("\r\n" <> resto, prontas, campos, campo),
    do: linhas("\n" <> resto, prontas, campos, campo)

  defp linhas("\n" <> resto, prontas, campos, campo),
    do: linhas(resto, [Enum.reverse([campo | campos]) | prontas], [], "")

  defp linhas(<<c::utf8, resto::binary>>, prontas, campos, campo),
    do: linhas(resto, prontas, campos, campo <> <<c::utf8>>)

  defp aspas("\"\"" <> resto, prontas, campos, campo),
    do: aspas(resto, prontas, campos, campo <> "\"")

  defp aspas("\"" <> resto, prontas, campos, campo), do: linhas(resto, prontas, campos, campo)

  defp aspas(<<c::utf8, resto::binary>>, prontas, campos, campo),
    do: aspas(resto, prontas, campos, campo <> <<c::utf8>>)
end
