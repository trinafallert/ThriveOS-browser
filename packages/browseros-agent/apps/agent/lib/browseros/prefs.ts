/** @public */
export const BROWSEROS_PREFS = {
  AGENT_PORT: 'thriveos.server.agent_port',
  MCP_PORT: 'thriveos.server.mcp_port',
  PROVIDERS: 'thriveos.providers',
  THIRD_PARTY_LLM_PROVIDERS: 'thriveos.third_party_llm.providers',
  PROXY_PORT: 'thriveos.server.proxy_port',
  SERVER_PORT: 'thriveos.server.server_port',
  ALLOW_REMOTE_MCP: 'thriveos.server.allow_remote_in_mcp',
  RESTART_SERVER: 'thriveos.server.restart_requested',
  SHOW_LLM_CHAT: 'thriveos.show_llm_chat',
  SHOW_LLM_HUB: 'thriveos.show_llm_hub',
  SHOW_TOOLBAR_LABELS: 'thriveos.show_toolbar_labels',
  VERTICAL_TABS_ENABLED: 'thriveos.vertical_tabs_enabled',
  INSTALL_ID: 'thriveos.metrics_install_id',
} as const
