# This file is responsible for configuring your application
# and its dependencies with the aid of the Config module.
#
# This configuration file is loaded before any dependency and
# is restricted to this project.

# General application configuration
import Config

config :lele_racoes,
  generators: [timestamp_type: :utc_datetime]

# Número do WhatsApp da loja, só com dígitos: 55, o DDD e o número.
# Com nil, os botões abrem a conversa pelo link geral da loja, sem o nome
# do produto na mensagem.
config :lele_racoes, :whatsapp, "5527995043320"

# Configure the endpoint
config :lele_racoes, LeleRacoesWeb.Endpoint,
  url: [host: "localhost"],
  adapter: Bandit.PhoenixAdapter,
  render_errors: [
    formats: [html: LeleRacoesWeb.ErrorHTML, json: LeleRacoesWeb.ErrorJSON],
    layout: false
  ],
  pubsub_server: LeleRacoes.PubSub,
  live_view: [signing_salt: "NbjVkaOV"]

# Configure Elixir's Logger
config :logger, :default_formatter,
  format: "$time $metadata[$level] $message\n",
  metadata: [:request_id]

# Use Jason for JSON parsing in Phoenix
config :phoenix, :json_library, Jason

# Import environment specific config. This must remain at the bottom
# of this file so it overrides the configuration defined above.
import_config "#{config_env()}.exs"
