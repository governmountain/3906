import zhCN from './zh-CN'
import enUS from './en-US'

export type Locale = 'zh-CN' | 'en-US'

export type LocaleMessages = typeof zhCN

export const locales: Record<Locale, LocaleMessages> = {
  'zh-CN': zhCN,
  'en-US': enUS
}

export {
  zhCN,
  enUS
}

export default locales
