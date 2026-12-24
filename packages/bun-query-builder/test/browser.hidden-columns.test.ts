/**
 * The browser model redacts a camelCase hidden attribute under its snake_case
 * column too: an API row may carry `key_hash` for a declared `keyHash`, and
 * matching the declared name alone let it through `toJSON()`.
 */
import { afterEach, beforeEach, describe, expect, it } from 'bun:test'
import { configureBrowser, createBrowserModel } from '../src/browser'

const realFetch = globalThis.fetch

beforeEach(() => {
  globalThis.fetch = (async () => new Response(JSON.stringify({ data: { id: 1, name: 'Production', key_hash: 'sha256$digest', keyHash: 'sha256$digest' } }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })) as any
  configureBrowser({ baseUrl: 'http://x.test/api' } as any)
})

afterEach(() => {
  globalThis.fetch = realFetch
})

describe('browser toJSON() and multi-word hidden attributes', () => {
  it('drops both the declared name and the column form', async () => {
    const ApiKey = createBrowserModel({
      name: 'ApiKey',
      table: 'api_keys',
      attributes: {
        name: { fillable: true },
        keyHash: { hidden: true },
      },
    } as const)
    const key = await ApiKey.find(1)
    const json = JSON.stringify(key?.toJSON())
    expect(json).not.toContain('sha256$digest')
    expect(json).toContain('Production')
  })

  it('drops the column form of a name that ends in an acronym', async () => {
    globalThis.fetch = (async () => new Response(JSON.stringify({ data: { id: 1, name: 'Production', signing_key: 'sha256$digest' } }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as any
    const Signer = createBrowserModel({
      name: 'Signer',
      table: 'signers',
      attributes: {
        name: { fillable: true },
        signingKEY: { hidden: true },
      },
    } as const)
    const json = JSON.stringify((await Signer.find(1))?.toJSON())
    expect(json).not.toContain('sha256$digest')
    expect(json).toContain('Production')
  })
})
