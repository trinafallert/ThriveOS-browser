/**
 * @license
 * Copyright 2025 ThriveOS
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { LLM_PROVIDERS } from '@thriveos/shared/schemas/llm'
import { createMiddleware } from 'hono/factory'
import type { RateLimiter } from '../../lib/rate-limiter/rate-limiter'
import type { ChatRequest } from '../types'

interface RateLimitMiddlewareDeps {
  rateLimiter?: RateLimiter
  thriveosId?: string
}

type ChatValidationInput = {
  in: { json: ChatRequest }
  out: { json: ChatRequest }
}

export function createBrowserosRateLimitMiddleware(
  deps: RateLimitMiddlewareDeps,
) {
  return createMiddleware<object, '*', ChatValidationInput>(async (c, next) => {
    const { rateLimiter, thriveosId } = deps

    if (!rateLimiter || !thriveosId) {
      return next()
    }

    const request = c.req.valid('json')

    if (request.provider === LLM_PROVIDERS.BROWSEROS) {
      rateLimiter.check(thriveosId)
      rateLimiter.record({
        conversationId: request.conversationId,
        thriveosId,
        provider: request.provider,
      })
    }

    return next()
  })
}
