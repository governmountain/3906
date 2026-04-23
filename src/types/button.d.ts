import type { ComponentSize, ComponentType } from './index'

export interface ButtonProps {
  type?: ComponentType
  size?: ComponentSize
  text?: boolean
  plain?: boolean
  dashed?: boolean
  hairline?: boolean
  disabled?: boolean
  loading?: boolean
  loadingText?: string
  icon?: string
  iconPosition?: 'left' | 'right'
  block?: boolean
  square?: boolean
  round?: boolean
  color?: string
  textColor?: string
}

export interface ButtonEmits {
  (e: 'click', event: MouseEvent | TouchEvent): void
}

export interface ButtonSlots {
  default: () => any
  icon?: () => any
  loading?: () => any
}

export interface ButtonInstance {
  $el: HTMLElement
}

export type ButtonComponent = DefineComponent<
  ButtonProps,
  {},
  {},
  {},
  {},
  {},
  {},
  ButtonEmits
>
