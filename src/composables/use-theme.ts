import { ref, watch, computed, type Ref, type ComputedRef } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'auto'

export type Theme = 'light' | 'dark'

export interface UseThemeOptions {
  initialMode?: ThemeMode
  storageKey?: string
  autoFollowSystem?: boolean
}

export interface UseThemeReturn {
  mode: Ref<ThemeMode>
  currentTheme: ComputedRef<Theme>
  isDark: ComputedRef<boolean>
  isLight: ComputedRef<boolean>
  setMode: (mode: ThemeMode) => void
  toggle: () => void
  initTheme: () => void
  systemTheme: Ref<Theme>
}

const STORAGE_KEY = 'uni-components-theme'
const THEME_CLASS = 'uc-theme'
const DARK_CLASS = 'dark'

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light'
  }
  
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  
  return 'light'
}

function getStoredTheme(storageKey: string): ThemeMode | null {
  if (typeof localStorage === 'undefined') {
    return null
  }
  
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'light' || stored === 'dark' || stored === 'auto') {
      return stored
    }
  } catch (e) {
    console.warn('Failed to read theme from localStorage:', e)
  }
  
  return null
}

function storeTheme(storageKey: string, mode: ThemeMode): void {
  if (typeof localStorage === 'undefined') {
    return
  }
  
  try {
    localStorage.setItem(storageKey, mode)
  } catch (e) {
    console.warn('Failed to save theme to localStorage:', e)
  }
}

function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') {
    return
  }
  
  const html = document.documentElement
  
  html.classList.remove(`${THEME_CLASS}-light`, `${THEME_CLASS}-dark`)
  html.classList.add(`${THEME_CLASS}-${theme}`)
  
  if (theme === 'dark') {
    html.classList.add(DARK_CLASS)
  } else {
    html.classList.remove(DARK_CLASS)
  }
  
  html.setAttribute('data-theme', theme)
}

export function useTheme(options: UseThemeOptions = {}): UseThemeReturn {
  const {
    initialMode = 'auto',
    storageKey = STORAGE_KEY,
    autoFollowSystem = true
  } = options
  
  const storedMode = getStoredTheme(storageKey)
  const mode = ref<ThemeMode>(storedMode || initialMode)
  const systemTheme = ref<Theme>(getSystemTheme())
  
  const currentTheme = computed<Theme>(() => {
    if (mode.value === 'auto') {
      return systemTheme.value
    }
    return mode.value
  })
  
  const isDark = computed(() => currentTheme.value === 'dark')
  const isLight = computed(() => currentTheme.value === 'light')
  
  const setMode = (newMode: ThemeMode): void => {
    mode.value = newMode
    storeTheme(storageKey, newMode)
  }
  
  const toggle = (): void => {
    if (mode.value === 'auto') {
      mode.value = currentTheme.value === 'light' ? 'dark' : 'light'
    } else {
      mode.value = mode.value === 'light' ? 'dark' : 'light'
    }
    storeTheme(storageKey, mode.value)
  }
  
  const initTheme = (): void => {
    applyTheme(currentTheme.value)
    
    if (autoFollowSystem && typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      
      systemTheme.value = mediaQuery.matches ? 'dark' : 'light'
      
      const handler = (e: MediaQueryListEvent): void => {
        systemTheme.value = e.matches ? 'dark' : 'light'
      }
      
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handler)
      }
    }
  }
  
  watch(
    currentTheme,
    (newTheme) => {
      applyTheme(newTheme)
    },
    { immediate: false }
  )
  
  return {
    mode,
    currentTheme,
    isDark,
    isLight,
    setMode,
    toggle,
    initTheme,
    systemTheme
  }
}
