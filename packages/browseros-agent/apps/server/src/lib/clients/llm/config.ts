/**
 * @license
 * Copyright 2025 ThriveOS
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * LLM config resolution - handles BROWSEROS provider lookup.
 */

import { LLM_PROVIDERS, type LLMConfig } from '@thriveos/shared/schemas/llm'
import { INLINED_ENV } from '../../../env'
import { logger } from '../../logger'
import { fetchThriveOSConfig, getLLMConfigFromProvider } from '../gateway'
import type { ResolvedLLMConfig } from './types'

export async function resolveLLMConfig(
  config: LLMConfig,
  thriveosId?: string,
): Promise<ResolvedLLMConfig> {
  if (config.provider !== LLM_PROVIDERS.BROWSEROS) {
    if (!config.model) {
      throw new Error(`model is required for ${config.provider} provider`)
    }
    return config as ResolvedLLMConfig
  }

  const configUrl = INLINED_ENV.BROWSEROS_CONFIG_URL
  if (!configUrl) {
    throw new Error(
      'BROWSEROS_CONFIG_URL environment variable is required for ThriveOS provider',
    )
  }

  logger.debug('Resolving BROWSEROS config', { configUrl, thriveosId })

  const thriveosConfig = await fetchThriveOSConfig(configUrl, thriveosId)
  const llmConfig = getLLMConfigFromProvider(thriveosConfig, 'default')

  return {
    ...config,
    model: llmConfig.modelName,
    apiKey: llmConfig.apiKey,
    baseUrl: llmConfig.baseUrl,
    upstreamProvider: llmConfig.providerType,
  }
}
