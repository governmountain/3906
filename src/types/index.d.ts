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

export interface ComponentInstance {
  $el: HTMLElement
}

export interface UniComponentsConfig {
  prefix?: string
  zIndex?: number
  size?: ComponentSize
  type?: ComponentType
  theme?: ThemeMode
}

export interface UniComponentsPluginOptions extends Partial<UniComponentsConfig> {}

export * from './button'
