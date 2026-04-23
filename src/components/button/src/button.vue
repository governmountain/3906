<template>
  <button
    class="uc-button"
    :class="[
      `uc-button--${type}`,
      `uc-button--${size}`,
      {
        'uc-button--plain': plain,
        'uc-button--text': text,
        'uc-button--dashed': dashed,
        'uc-button--hairline': hairline,
        'uc-button--disabled': disabled,
        'uc-button--loading': loading,
        'uc-button--block': block,
        'uc-button--square': square,
        'uc-button--round': round,
        'uc-button--icon': icon || $slots.icon,
        'uc-button--icon-left': (icon || $slots.icon) && iconPosition === 'left',
        'uc-button--icon-right': (icon || $slots.icon) && iconPosition === 'right'
      }
    ]"
    :style="buttonStyle"
    :disabled="disabled || loading"
    @click="handleClick"
  >
    <div v-if="loading" class="uc-button__loading">
      <span class="uc-loading__spinner"></span>
      <span v-if="loadingText" class="uc-loading__text">{{ loadingText }}</span>
    </div>
    
    <div class="uc-button__content">
      <slot name="icon">
        <text v-if="icon" class="uc-button__icon">{{ icon }}</text>
      </slot>
      <slot></slot>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps, ButtonEmits } from '@/types'

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'primary',
  size: 'normal',
  text: false,
  plain: false,
  dashed: false,
  hairline: false,
  disabled: false,
  loading: false,
  loadingText: '',
  icon: '',
  iconPosition: 'left',
  block: false,
  square: false,
  round: false,
  color: '',
  textColor: ''
})

const emit = defineEmits<ButtonEmits>()

const buttonStyle = computed(() => {
  const style: Record<string, string> = {}
  
  if (props.color) {
    style.backgroundColor = props.color
    style.borderColor = props.color
    
    if (!props.plain && !props.text) {
      style.color = 'var(--uc-white)'
    } else if (props.plain) {
      style.color = props.color
    }
  }
  
  if (props.textColor) {
    style.color = props.textColor
  }
  
  return style
})

const handleClick = (event: MouseEvent | TouchEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>

<style lang="scss" scoped>
@import '../style/index';
</style>
