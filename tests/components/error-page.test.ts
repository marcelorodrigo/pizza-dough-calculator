import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import ErrorPage from '../../app/error.vue'
import { NuxtLinkStub } from '../helpers/nuxt-stubs'

function mountError(status: number) {
  const clearError = vi.fn(() => Promise.resolve())
  vi.stubGlobal('clearError', clearError)

  const wrapper = mount(ErrorPage, {
    props: {
      error: { status } as never
    },
    global: {
      stubs: { NuxtLink: NuxtLinkStub }
    }
  })

  return { wrapper, clearError }
}

describe('ErrorPage', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renders the not-found state and links every calculator', async () => {
    const { wrapper, clearError } = mountError(404)

    expect(wrapper.get('h1').text()).toBe('Dough recipe not found')
    expect(wrapper.text()).toContain('ERROR 404')
    expect(wrapper.text()).toContain('never made it onto the menu')
    expect(wrapper.findAll('nav a')).toHaveLength(4)

    await wrapper.get('button').trigger('click')
    expect(clearError).toHaveBeenCalledWith({ redirect: '/' })
    expect(wrapper.get('a').attributes('href')).toBe('/')
  })

  it('renders the generic error state with the provided status', () => {
    const { wrapper } = mountError(500)

    expect(wrapper.get('h1').text()).toBe('Something went wrong')
    expect(wrapper.text()).toContain('Error 500')
    expect(wrapper.text()).toContain('interrupted this bake')
  })
})
