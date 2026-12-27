import { isDoughRecipeInput } from '../domain/dough-recipe/persistence'
import type { DoughRecipeInput } from '../domain/dough-recipe/types'

export const SHARE_HASH_PARAM = 'r'
export const SHARE_VERSION_PREFIX = 'v1.'
export const MAX_ENCODED_SHARE_LENGTH = 6000

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/

function toBase64Url(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCodePoint(byte)
  return btoa(binary)
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')
}

function fromBase64Url(payload: string): Uint8Array | null {
  if (!BASE64URL_PATTERN.test(payload)) return null
  if (payload.length % 4 === 1) return null

  const base64 = payload
    .replaceAll('-', '+')
    .replaceAll('_', '/')
    .padEnd(payload.length + ((4 - (payload.length % 4)) % 4), '=')
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.codePointAt(index) ?? 0
  }
  return bytes
}

export function encodeRecipeShare(recipe: DoughRecipeInput): string {
  const bytes = new TextEncoder().encode(JSON.stringify(recipe))
  return `${SHARE_VERSION_PREFIX}${toBase64Url(bytes)}`
}

export function decodeRecipeShare(encoded: string): DoughRecipeInput | null {
  if (typeof encoded !== 'string') return null
  if (encoded.length > MAX_ENCODED_SHARE_LENGTH) return null
  if (!encoded.startsWith(SHARE_VERSION_PREFIX)) return null

  try {
    const bytes = fromBase64Url(encoded.slice(SHARE_VERSION_PREFIX.length))
    if (!bytes) return null
    const json = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    const parsed: unknown = JSON.parse(json)
    return isDoughRecipeInput(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function readRecipeShareFromHash(hash: string): DoughRecipeInput | null {
  if (typeof hash !== 'string') return null
  const normalized = hash.startsWith('#') ? hash.slice(1) : hash
  if (!normalized) return null

  for (const segment of normalized.split('&')) {
    const separator = segment.indexOf('=')
    if (separator === -1) continue
    if (segment.slice(0, separator) !== SHARE_HASH_PARAM) continue
    const decoded = decodeRecipeShare(segment.slice(separator + 1))
    if (decoded) return decoded
  }

  return null
}
