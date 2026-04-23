import type { App, Plugin } from 'vue'
import * as components from './components'
import * as composables from './composables'
import * as utils from './utils'
import { provideLocale } from './hooks'
import type { UniComponentsPluginOptions } from './types'

const install = (app: App, options?: UniComponentsPluginOptions): void => {
  Object.values(components).forEach((component: any) => {
    if (component.install) {
      app.use(component)
    } else if (component.name) {
      app.component(component.name, component)
    }
  })
  
  if (options) {
    provideLocale({
      locale: options.locale || 'zh-CN',
      messages: {}
    })
  }
}

export {
  components,
  composables,
  utils
}

export * from './components'
export * from './composables'
export * from './utils'
export * from './hooks'
export * from './types'

export default {
  install,
  version: '1.0.0'
} as Plugin
