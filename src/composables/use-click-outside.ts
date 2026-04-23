import { ref, onMounted, onUnmounted, watch, type Ref, type WatchStopHandle } from 'vue'
import { isH5 } from '@/utils/platform'

export interface UseClickOutsideOptions {
  enabled?: Ref<boolean> | boolean
  exclude?: Ref<HTMLElement | null>[]
}

export interface UseClickOutsideReturn {
  isClickOutside: Ref<boolean>
}

export function useClickOutside(
  target: Ref<HTMLElement | null>,
  callback: (event: Event) => void,
  options: UseClickOutsideOptions = {}
): UseClickOutsideReturn {
  const isClickOutside = ref(false)
  let watchStopHandle: WatchStopHandle | null = null

  const { enabled = true, exclude = [] } = options

  const shouldHandle = (): boolean => {
    if (typeof enabled === 'boolean') {
      return enabled
    }
    return enabled.value
  }

  const isExcludedElement = (element: HTMLElement): boolean => {
    return exclude.some(excluded => {
      const excludedEl = excluded.value
      if (!excludedEl) return false
      return excludedEl.contains(element) || excludedEl === element
    })
  }

  const handleClick = (event: Event): void => {
    if (!shouldHandle()) return

    const targetEl = target.value
    const clickTarget = event.target as HTMLElement

    if (!targetEl) {
      isClickOutside.value = true
      return
    }

    const clickedOutside = !targetEl.contains(clickTarget) && targetEl !== clickTarget
    const isExcluded = isExcludedElement(clickTarget)

    isClickOutside.value = clickedOutside && !isExcluded

    if (isClickOutside.value) {
      callback(event)
    }
  }

  const setupListener = (): void => {
    if (!isH5) return
    document.addEventListener('click', handleClick, true)
    document.addEventListener('touchstart', handleClick, true)
  }

  const removeListener = (): void => {
    if (!isH5) return
    document.removeEventListener('click', handleClick, true)
    document.removeEventListener('touchstart', handleClick, true)
  }

  onMounted(() => {
    if (typeof enabled !== 'boolean') {
      watchStopHandle = watch(
        enabled,
        (newValue) => {
          if (newValue) {
            setupListener()
          } else {
            removeListener()
          }
        },
        { immediate: true }
      )
    } else if (enabled) {
      setupListener()
    }
  })

  onUnmounted(() => {
    removeListener()
    if (watchStopHandle) {
      watchStopHandle()
    }
  })

  return {
    isClickOutside
  }
}
