import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import RecipeShareControls from '../../app/components/recipe/RecipeShareControls.vue'
import { createDefaultDoughRecipeInput } from '../../app/domain/dough-recipe/defaults'
import { encodeRecipeShare } from '../../app/utils/recipe-share'

afterEach(() => vi.unstubAllGlobals())

function findButton(wrapper: VueWrapper, label: string) {
  const button = wrapper.findAll('button').find(candidate => candidate.text() === label)
  if (!button) throw new Error(`Missing button: ${label}`)
  return button
}

function expectedShareUrl(recipe: ReturnType<typeof createDefaultDoughRecipeInput>) {
  return `${window.location.origin}${window.location.pathname}#r=${encodeRecipeShare(recipe)}`
}

function stubNavigator(options: { writeText?: ReturnType<typeof vi.fn>; share?: ReturnType<typeof vi.fn> } = {}) {
  vi.stubGlobal('navigator', {
    clipboard: {
      writeText: options.writeText ?? vi.fn().mockResolvedValue(undefined)
    },
    ...(options.share ? { share: options.share } : {})
  })
}

describe('RecipeShareControls', () => {
  it('copies a URL containing the encoded recipe and shows confirmation', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    stubNavigator({ writeText })
    const recipe = createDefaultDoughRecipeInput()
    recipe.ingredients.hydrationPercent = 70
    const wrapper = mount(RecipeShareControls, { props: { recipe } })

    expect(wrapper.get('section').attributes('aria-label')).toBe('Share this recipe')
    await findButton(wrapper, 'Copy recipe link').trigger('click')
    await flushPromises()

    const writtenUrl = writeText.mock.calls[0]?.[0] as string
    expect(writtenUrl).toBe(expectedShareUrl(recipe))
    expect(writtenUrl).toContain('#r=v1.')
    expect(writtenUrl).toContain(encodeRecipeShare(recipe))
    expect(wrapper.get('[aria-live="polite"]').text()).toBe('Recipe link copied')

    wrapper.unmount()
  })

  it('shows an error message when copying fails', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard unavailable'))
    stubNavigator({ writeText })
    const wrapper = mount(RecipeShareControls, {
      props: { recipe: createDefaultDoughRecipeInput() }
    })

    await findButton(wrapper, 'Copy recipe link').trigger('click')
    await flushPromises()

    expect(wrapper.get('[aria-live="polite"]').text()).toContain('Could not copy recipe link')
    wrapper.unmount()
  })

  it('hides the share button when navigator.share is unavailable', async () => {
    stubNavigator()
    const wrapper = mount(RecipeShareControls, {
      props: { recipe: createDefaultDoughRecipeInput() }
    })
    await nextTick()

    expect(wrapper.findAll('button').map(button => button.text())).toEqual(['Copy recipe link'])

    wrapper.unmount()
  })

  it('shares the encoded URL when navigator.share is available', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    stubNavigator({ share })
    const recipe = createDefaultDoughRecipeInput()
    recipe.ingredients.hydrationPercent = 68
    const wrapper = mount(RecipeShareControls, { props: { recipe } })
    await nextTick()

    await findButton(wrapper, 'Share recipe').trigger('click')
    await flushPromises()

    expect(share).toHaveBeenCalledWith(expect.objectContaining({
      title: expect.any(String),
      text: expect.any(String),
      url: expectedShareUrl(recipe)
    }))
    expect(wrapper.get('[aria-live="polite"]').text()).toBe('')

    wrapper.unmount()
  })

  it('ignores share cancellation and reports other share failures', async () => {
    const cancel = Object.assign(new Error('cancelled'), { name: 'AbortError' })
    const share = vi.fn().mockRejectedValueOnce(cancel)
    stubNavigator({ share })
    const wrapper = mount(RecipeShareControls, {
      props: { recipe: createDefaultDoughRecipeInput() }
    })
    await nextTick()

    await findButton(wrapper, 'Share recipe').trigger('click')
    await flushPromises()
    expect(wrapper.get('[aria-live="polite"]').text()).toBe('')

    share.mockRejectedValueOnce(new Error('Share failed'))
    await findButton(wrapper, 'Share recipe').trigger('click')
    await flushPromises()
    expect(wrapper.get('[aria-live="polite"]').text()).toContain('Could not share recipe link')

    wrapper.unmount()
  })
})
