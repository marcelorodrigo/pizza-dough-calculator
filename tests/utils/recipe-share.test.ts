import { describe, expect, it } from 'vitest'
import { createDefaultDoughRecipeInput } from '../../app/domain/dough-recipe/defaults'
import type { DoughRecipeInput } from '../../app/domain/dough-recipe/types'
import {
  decodeRecipeShare,
  encodeRecipeShare,
  MAX_ENCODED_SHARE_LENGTH,
  readRecipeShareFromHash,
  SHARE_VERSION_PREFIX
} from '../../app/utils/recipe-share'

function encodeRawJson(value: unknown): string {
  const bytes = new TextEncoder().encode(typeof value === 'string' ? value : JSON.stringify(value))
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  const base64url = btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
  return `${SHARE_VERSION_PREFIX}${base64url}`
}

function createModifiedRecipe(): DoughRecipeInput {
  const recipe = createDefaultDoughRecipeInput()
  recipe.style = 'pan-pizza'
  recipe.target = {
    firstBallCount: 2,
    firstBallWeightGrams: 300,
    secondGroupEnabled: true,
    secondBallCount: 2,
    secondBallWeightGrams: 450,
    wastagePercent: 2,
    oldDoughOutGrams: 50,
    oldDoughInEnabled: true,
    oldDoughInPercent: 10,
    oldDoughStrength: 'high'
  }
  recipe.ingredients = {
    flourCount: 6,
    flourShares: [10, 10, 10, 10, 30, 30],
    flourSharesByCount: {
      '1': [1],
      '6': [10, 10, 10, 10, 30, 30]
    },
    hydrationPercent: 72,
    saltPercent: 2.5,
    fatEnabled: true,
    fatPercent: 3
  }
  recipe.fermentation = {
    roomHours: 12,
    roomTemperature: 72,
    controlledEnabled: true,
    controlledHours: 24,
    controlledTemperature: 40,
    temperatureUnit: 'F'
  }
  recipe.yeast = {
    type: 'LSI',
    adjustmentPercent: 10
  }
  recipe.preferments = {
    autolysisEnabled: true,
    autolysisFlourPercent: 50,
    autolysisWaterPercent: 60,
    poolishEnabled: true,
    poolishFlourPercent: 30,
    poolishHours: 6,
    bigaEnabled: false,
    bigaFlourPercent: 30
  }
  return recipe
}

describe('recipe share encoding', () => {
  it('round-trips the default recipe with a URL-safe payload', () => {
    const recipe = createDefaultDoughRecipeInput()
    const encoded = encodeRecipeShare(recipe)

    expect(encoded.startsWith(SHARE_VERSION_PREFIX)).toBe(true)
    expect(encoded.slice(SHARE_VERSION_PREFIX.length)).toMatch(/^[A-Za-z0-9_-]+$/)
    expect(encoded).not.toMatch(/[=+/]/)
    expect(encoded.length).toBeLessThanOrEqual(MAX_ENCODED_SHARE_LENGTH)
    expect(decodeRecipeShare(encoded)).toEqual(recipe)
  })

  it('round-trips a full recipe with six flours, preferments and Fahrenheit', () => {
    const recipe = createModifiedRecipe()
    const encoded = encodeRecipeShare(recipe)

    expect(encoded.length).toBeLessThan(MAX_ENCODED_SHARE_LENGTH)
    expect(encoded.slice(SHARE_VERSION_PREFIX.length)).toMatch(/^[A-Za-z0-9_-]+$/)
    expect(decodeRecipeShare(encoded)).toEqual(recipe)
  })

  it('rejects wrong versions, malformed base64url and oversized payloads', () => {
    const encoded = encodeRecipeShare(createDefaultDoughRecipeInput())

    expect(decodeRecipeShare(`v2.${encoded.slice(SHARE_VERSION_PREFIX.length)}`)).toBeNull()
    expect(decodeRecipeShare(encoded.slice(SHARE_VERSION_PREFIX.length))).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}`)).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}not+valid/`)).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}%%%%`)).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}A`)).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}_w`)).toBeNull()
    expect(decodeRecipeShare(`${SHARE_VERSION_PREFIX}${'A'.repeat(MAX_ENCODED_SHARE_LENGTH)}`)).toBeNull()
  })

  it('rejects payloads that are not valid recipe JSON', () => {
    expect(decodeRecipeShare(encodeRawJson('{not json'))).toBeNull()
    expect(decodeRecipeShare(encodeRawJson({}))).toBeNull()
    expect(decodeRecipeShare(encodeRawJson(null))).toBeNull()
    expect(decodeRecipeShare(encodeRawJson('not an object'))).toBeNull()
  })

  it('rejects payloads whose values fail recipe validation', () => {
    const invalid = createDefaultDoughRecipeInput()
    invalid.ingredients.hydrationPercent = 200
    expect(decodeRecipeShare(encodeRawJson(invalid))).toBeNull()

    const missing = { ...createDefaultDoughRecipeInput() } as Record<string, unknown>
    delete missing.yeast
    expect(decodeRecipeShare(encodeRawJson(missing))).toBeNull()
  })

  it('reads the share payload from the hash and ignores unrelated hash content', () => {
    const recipe = createModifiedRecipe()
    const encoded = encodeRecipeShare(recipe)

    expect(readRecipeShareFromHash(`#r=${encoded}`)).toEqual(recipe)
    expect(readRecipeShareFromHash(`r=${encoded}`)).toEqual(recipe)
    expect(readRecipeShareFromHash(`#other=1&r=${encoded}&more=2`)).toEqual(recipe)
    expect(readRecipeShareFromHash(`#r=bad&r=${encoded}`)).toEqual(recipe)

    expect(readRecipeShareFromHash('')).toBeNull()
    expect(readRecipeShareFromHash('#')).toBeNull()
    expect(readRecipeShareFromHash('#section')).toBeNull()
    expect(readRecipeShareFromHash('#other=value')).toBeNull()
    expect(readRecipeShareFromHash('#r=not-a-share')).toBeNull()
    expect(readRecipeShareFromHash(`#other=${encoded}`)).toBeNull()
  })
})
