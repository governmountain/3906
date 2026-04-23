import { ref, type Ref } from 'vue'

export interface UseLoadingOptions {
  initialValue?: boolean
  delay?: number
}

export interface UseLoadingReturn {
  loading: Ref<boolean>
  start: () => void
  stop: () => void
  toggle: () => void
  run: <T>(fn: () => Promise<T>) => Promise<T>
}

export function useLoading(options: UseLoadingOptions = {}): UseLoadingReturn {
  const { initialValue = false, delay = 0 } = options

  const loading = ref(initialValue)
  let timer: number | null = null

  const start = (): void => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    
    if (delay > 0) {
      timer = setTimeout(() => {
        loading.value = true
        timer = null
      }, delay)
    } else {
      loading.value = true
    }
  }

  const stop = (): void => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    loading.value = false
  }

  const toggle = (): void => {
    if (loading.value) {
      stop()
    } else {
      start()
    }
  }

  const run = async <T>(fn: () => Promise<T>): Promise<T> => {
    start()
    try {
      const result = await fn()
      return result
    } finally {
      stop()
    }
  }

  return {
    loading,
    start,
    stop,
    toggle,
    run
  }
}
