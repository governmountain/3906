import Button from './src/button.vue'
import type { App, Plugin } from 'vue'

Button.install = (app: App): void => {
  app.component(Button.name || 'UcButton', Button)
}

export default Button as typeof Button & Plugin
export * from './src/button'
