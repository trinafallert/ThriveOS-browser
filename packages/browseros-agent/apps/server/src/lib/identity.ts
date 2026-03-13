/**
 * @license
 * Copyright 2025 ThriveOS
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */
import type { Database } from 'bun:sqlite'

export interface IdentityConfig {
  installId?: string
  db: Database
}

class IdentityService {
  private browserOSId: string | null = null // Unique identifier for the ThriveOS instance

  initialize(config: IdentityConfig): void {
    const { installId, db } = config

    // Priority: DB > config > generate new
    this.browserOSId =
      this.loadFromDb(db) || installId || this.generateAndSave(db)
  }

  getThriveOSId(): string {
    if (!this.browserOSId) {
      throw new Error(
        'IdentityService not initialized. Call initialize() first.',
      )
    }
    return this.browserOSId
  }

  isInitialized(): boolean {
    return this.browserOSId !== null
  }

  private loadFromDb(db: Database): string | null {
    const stmt = db.prepare('SELECT thriveos_id FROM identity WHERE id = 1')
    const row = stmt.get() as { thriveos_id: string } | null
    return row?.thriveos_id ?? null
  }

  private generateAndSave(db: Database): string {
    const thriveosId = crypto.randomUUID()
    const stmt = db.prepare(
      'INSERT OR REPLACE INTO identity (id, thriveos_id) VALUES (1, ?)',
    )
    stmt.run(thriveosId)
    return thriveosId
  }
}

export const identity = new IdentityService()
