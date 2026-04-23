import { ref, inject, provide, type Ref } from 'vue'
import { locales, type Locale, type LocaleMessages } from '@/locales'

const LOCALE_KEY = Symbol('uni-components-locale')

const STORAGE_KEY = 'uni-components-locale'

function getStoredLocale(): Locale | null {
  if (typeof localStorage === 'undefined') {
    return null
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'zh-CN' || stored === 'en-US') {
      return stored
    }
  } catch (e) {
    console.warn('Failed to read locale from localStorage:', e)
  }
  
  return null
}

function storeLocale(locale: Locale): void {
  if (typeof localStorage === 'undefined') {
    return
  }
  
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch (e) {
    console.warn('Failed to save locale to localStorage:', e)
  }
}

function getBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') {
    return 'zh-CN'
  }
  
  const lang = navigator.language || (navigator as any).userLanguage
  
  if (lang.startsWith('zh')) {
    return 'zh-CN'
  }
  
  return 'en-US'
}

function deepMerge<T extends object>(target: T, source: Partial<T>): T {
  const result = { ...target }
  
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceValue = source[key]
      const targetValue = result[key]
      
      if (
        sourceValue !== null &&
        typeof sourceValue === 'object' &&
        !Array.isArray(sourceValue) &&
        targetValue !== null &&
        typeof targetValue === 'object' &&
        !Array.isArray(targetValue)
      ) {
        result[key] = deepMerge(targetValue as object, sourceValue as object) as any
      } else {
        result[key] = sourceValue as any
      }
    }
  }
  
  return result
}

function getNestedValue(obj: any, path: string): string | undefined {
  const keys = path.split('.')
  let result: any = obj
  
  for (const key of keys) {
    if (result === null || result === undefined) {
      return undefined
    }
    result = result[key]
  }
  
  return typeof result === 'string' ? result : undefined
}

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params || Object.keys(params).length === 0) {
    return template
  }
  
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    if (params[key] !== undefined) {
      return String(params[key])
    }
    return match
  })
}

export interface UseLocaleOptions {
  initialLocale?: Locale
  storageKey?: string
  enablePersistence?: boolean
}

export interface UseLocaleReturn {
  currentLocale: Ref<Locale>
  messages: Ref<Record<Locale, LocaleMessages>>
  t: (key: string, params?: Record<string, string | number>) => string
  setLocale: (locale: Locale) => void
  getLocale: () => Locale
  addMessages: (locale: Locale, newMessages: LocaleMessages) => void
  mergeMessages: (locale: Locale, newMessages: LocaleMessages) => void
  hasMessage: (key: string, locale?: Locale) => boolean
}

export function useLocale(options: UseLocaleOptions = {}): UseLocaleReturn {
  const {
    initialLocale,
    enablePersistence = true
  } = options
  
  let resolvedLocale: Locale = 'zh-CN'
  
  if (enablePersistence) {
    const stored = getStoredLocale()
    if (stored) {
      resolvedLocale = stored
    } else if (initialLocale) {
      resolvedLocale = initialLocale
    } else {
      resolvedLocale = getBrowserLocale()
    }
  } else if (initialLocale) {
    resolvedLocale = initialLocale
  } else {
    resolvedLocale = getBrowserLocale()
  }
  
  const currentLocale = ref<Locale>(resolvedLocale)
  const messages = ref<Record<Locale, LocaleMessages>>({
    'zh-CN': { ...locales['zh-CN'] },
    'en-US': { ...locales['en-US'] }
  })
  
  const t = (key: string, params?: Record<string, string | number>): string => {
    const value = getNestedValue(messages.value[currentLocale.value], key)
    
    if (value === undefined) {
      const fallbackValue = getNestedValue(messages.value['zh-CN'], key)
      if (fallbackValue === undefined) {
        return key
      }
      return interpolate(fallbackValue, params)
    }
    
    return interpolate(value, params)
  }
  
  const hasMessage = (key: string, locale?: Locale): boolean => {
    const targetLocale = locale || currentLocale.value
    const value = getNestedValue(messages.value[targetLocale], key)
    return value !== undefined
  }
  
  const setLocale = (locale: Locale): void => {
    currentLocale.value = locale
    if (enablePersistence) {
      storeLocale(locale)
    }
  }
  
  const getLocale = (): Locale => {
    return currentLocale.value
  }
  
  const addMessages = (locale: Locale, newMessages: LocaleMessages): void => {
    messages.value[locale] = newMessages
  }
  
  const mergeMessages = (locale: Locale, newMessages: LocaleMessages): void => {
    messages.value[locale] = deepMerge(messages.value[locale], newMessages)
  }
  
  return {
    currentLocale,
    messages,
    t,
    setLocale,
    getLocale,
    addMessages,
    mergeMessages,
    hasMessage
  }
}

export interface LocaleConfig {
  locale?: Locale
  messages?: Partial<Record<Locale, LocaleMessages>>
  enablePersistence?: boolean
}

export function provideLocale(config: LocaleConfig = {}): void {
  const {
    locale,
    messages: customMessages,
    enablePersistence
  } = config
  
  const localeInstance = useLocale({
    initialLocale: locale,
    enablePersistence
  })
  
  if (customMessages) {
    for (const lang in customMessages) {
      if (Object.prototype.hasOwnProperty.call(customMessages, lang)) {
        const localeKey = lang as Locale
        if (customMessages[localeKey]) {
          localeInstance.mergeMessages(localeKey, customMessages[localeKey]!)
        }
      }
    }
  }
  
  provide(LOCALE_KEY, localeInstance)
}

export function injectLocale(): UseLocaleReturn {
  const locale = inject(LOCALE_KEY)
  
  if (!locale) {
    const defaultLocale = useLocale()
    provide(LOCALE_KEY, defaultLocale)
    return defaultLocale
  }
  
  return locale as UseLocaleReturn
}

export {
  locales
}

export type {
  Locale,
  LocaleMessages
}
