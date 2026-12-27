import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AboutPage from '../../app/pages/about.vue'
import { NuxtLinkStub } from '../helpers/nuxt-stubs'

describe('AboutPage', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('renders the about copy and source link', () => {
    const useHead = vi.fn()
    vi.stubGlobal('useHead', useHead)

    const wrapper = mount(AboutPage, {
      global: { stubs: { NuxtLink: NuxtLinkStub } }
    })

    expect(wrapper.get('h1').text()).toBe('A quiet kitchen tool.')
    expect(wrapper.text()).toContain('free, baker-focused pizza dough calculator')
    expect(wrapper.text()).toContain('no accounts, no server, and no cloud storage')
    expect(wrapper.text()).toContain('use it offline')
    const link = wrapper.get('a')
    expect(link.text()).toBe('Source on GitHub')
    expect(link.attributes('href')).toBe('https://github.com/marcelorodrigo/tipo00')
    expect(useHead).toHaveBeenCalledOnce()
  })
})
