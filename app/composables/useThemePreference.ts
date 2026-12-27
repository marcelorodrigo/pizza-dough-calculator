import { computed, onMounted, onUnmounted, ref, watch, type ComputedRef, type Ref } from 'vue'
import {
  isThemePreference,
  resolveTheme,
  THEME_COLORS,
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference
} from '../domain/theme'
import type { CalculatorStateStore } from '../services/calculator-state-store'

interface ThemePreferenceController {
  preference: Ref<ThemePreference>
  resolvedTheme: ComputedRef<ResolvedTheme>
  setPreference: (value: ThemePreference) => void
}

const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

/** Returns the dark-scheme media query when the browser exposes matchMedia. */
function getMediaQuery(): MediaQueryList | null {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(DARK_MEDIA_QUERY)
    : null
}

/** Applies a resolved theme to the document root and theme-color metadata. */
function applyTheme(theme: ResolvedTheme) {
  if (typeof document === 'undefined') return

  document.documentElement.classList.toggle('dark', theme === 'dark')
  const color = THEME_COLORS[theme]
  const metas = Array.from(document.querySelectorAll('meta[name="theme-color"]'))

  const first = metas[0]
  if (first) {
    metas.slice(1).forEach(meta => meta.remove())
    first.setAttribute('content', color)
    first.removeAttribute('media')
    return
  }

  if (document.head) {
    const meta = document.createElement('meta')
    meta.setAttribute('name', 'theme-color')
    meta.setAttribute('content', color)
    document.head.appendChild(meta)
  }
}

/** Creates reactive theme state and persists the user's preference through the store. */
export function useThemePreference(store?: CalculatorStateStore): ThemePreferenceController {
  const stateStore = store ?? useNuxtApp().$calculatorStateStore ?? {
    load: () => null,
    save: () => {}
  }
  const preference = ref<ThemePreference>('system')
  const mediaQuery = getMediaQuery()
  const systemPrefersDark = ref(mediaQuery?.matches ?? false)
  const resolvedTheme = computed<ResolvedTheme>(() =>
    resolveTheme(preference.value, systemPrefersDark.value)
  )
  let isMounted = false
  let syncTimer: ReturnType<typeof setTimeout> | undefined

  /** Keeps the cached system preference in sync with media changes. */
  function onSystemThemeChange(event: MediaQueryListEvent) {
    systemPrefersDark.value = event.matches
  }

  watch(resolvedTheme, theme => {
    if (isMounted) applyTheme(theme)
  })

  onMounted(() => {
    const saved = stateStore.load(THEME_STORAGE_KEY)
    if (isThemePreference(saved)) preference.value = saved
    isMounted = true
    applyTheme(resolvedTheme.value)
    // Re-apply after the head manager's initial async DOM render restores the
    // server-rendered theme-color metas.
    syncTimer = setTimeout(() => {
      applyTheme(resolvedTheme.value)
      syncTimer = setTimeout(() => applyTheme(resolvedTheme.value), 0)
    }, 0)
    mediaQuery?.addEventListener('change', onSystemThemeChange)
  })

  onUnmounted(() => {
    if (syncTimer !== undefined) clearTimeout(syncTimer)
    mediaQuery?.removeEventListener('change', onSystemThemeChange)
  })

  /** Persists and applies a validated theme preference. */
  function setPreference(value: ThemePreference) {
    if (!isThemePreference(value)) return
    preference.value = value
    stateStore.save(THEME_STORAGE_KEY, value)
  }

  return { preference, resolvedTheme, setPreference }
}
