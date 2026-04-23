import type { PropType } from 'vue'
import type { ComponentSize, ComponentType, ComponentPosition } from '@/types'

export const sizeProp = {
  type: String as PropType<ComponentSize>,
  default: 'normal' as ComponentSize,
  validator: (value: string) => ['large', 'normal', 'small', 'mini'].includes(value)
}

export const typeProp = {
  type: String as PropType<ComponentType>,
  default: 'primary' as ComponentType,
  validator: (value: string) => ['primary', 'success', 'warning', 'danger', 'info'].includes(value)
}

export const disabledProp = {
  type: Boolean,
  default: false
}

export const loadingProp = {
  type: Boolean,
  default: false
}

export const blockProp = {
  type: Boolean,
  default: false
}

export const roundProp = {
  type: Boolean,
  default: false
}

export const squareProp = {
  type: Boolean,
  default: false
}

export const plainProp = {
  type: Boolean,
  default: false
}

export const textProp = {
  type: Boolean,
  default: false
}

export const dashedProp = {
  type: Boolean,
  default: false
}

export const hairlineProp = {
  type: Boolean,
  default: false
}

export const colorProp = {
  type: String,
  default: ''
}

export const textColorProp = {
  type: String,
  default: ''
}

export const positionProp = {
  type: String as PropType<ComponentPosition>,
  default: 'bottom' as ComponentPosition,
  validator: (value: string) => ['top', 'right', 'bottom', 'left'].includes(value)
}

export interface UseCommonPropsOptions {
  size?: boolean
  type?: boolean
  disabled?: boolean
  loading?: boolean
  block?: boolean
  round?: boolean
  square?: boolean
  plain?: boolean
  text?: boolean
  dashed?: boolean
  hairline?: boolean
  color?: boolean
  textColor?: boolean
  position?: boolean
}

export function useCommonProps(options: UseCommonPropsOptions = {}) {
  const props: Record<string, any> = {}
  
  if (options.size !== false) {
    props.size = sizeProp
  }
  
  if (options.type !== false) {
    props.type = typeProp
  }
  
  if (options.disabled !== false) {
    props.disabled = disabledProp
  }
  
  if (options.loading !== false) {
    props.loading = loadingProp
  }
  
  if (options.block !== false) {
    props.block = blockProp
  }
  
  if (options.round !== false) {
    props.round = roundProp
  }
  
  if (options.square !== false) {
    props.square = squareProp
  }
  
  if (options.plain !== false) {
    props.plain = plainProp
  }
  
  if (options.text !== false) {
    props.text = textProp
  }
  
  if (options.dashed !== false) {
    props.dashed = dashedProp
  }
  
  if (options.hairline !== false) {
    props.hairline = hairlineProp
  }
  
  if (options.color !== false) {
    props.color = colorProp
  }
  
  if (options.textColor !== false) {
    props.textColor = textColorProp
  }
  
  if (options.position !== false) {
    props.position = positionProp
  }
  
  return props
}
