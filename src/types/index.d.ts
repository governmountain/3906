import type { DefineComponent, Plugin, Ref, ComputedRef } from 'vue'

export type ComponentInstall<T> = T & Plugin

export type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (
  k: infer I
) => void
  ? I
  : never

export type ExtractPropTypes<O> = O extends {
  props: infer P
}
  ? P
  : never

export type ComponentSize = 'large' | 'normal' | 'small' | 'mini'

export type ComponentType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export type ComponentPosition = 'top' | 'right' | 'bottom' | 'left'

export type ComponentDirection = 'horizontal' | 'vertical'

export type ComponentAlign = 'left' | 'center' | 'right'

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

export type Locale = 'zh-CN' | 'en-US'

export interface LocaleMessages {
  [key: string]: string | LocaleMessages
}

export interface UseLocaleOptions {
  initialLocale?: Locale
  storageKey?: string
}

export interface UseLocaleReturn {
  currentLocale: Ref<Locale>
  messages: Ref<Record<Locale, LocaleMessages>>
  t: (key: string, params?: Record<string, string | number>) => string
  setLocale: (locale: Locale) => void
  getLocale: () => Locale
  addMessages: (locale: Locale, newMessages: LocaleMessages) => void
  mergeMessages: (locale: Locale, newMessages: LocaleMessages) => void
}

export interface LocaleConfig {
  locale: Locale
  messages: Partial<Record<Locale, LocaleMessages>>
}

export interface ComponentInstance {
  $el: HTMLElement
}

export interface UniComponentsConfig {
  prefix?: string
  zIndex?: number
  size?: ComponentSize
  type?: ComponentType
  theme?: ThemeMode
  locale?: Locale
}

export interface UniComponentsPluginOptions extends Partial<UniComponentsConfig> {}

export * from './button'
