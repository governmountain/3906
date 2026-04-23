import { ref, computed, watch, type Ref, type ComputedRef } from 'vue'

export interface UsePaginationOptions {
  currentPage?: number
  pageSize?: number
  total?: number
  pageSizeOptions?: number[]
}

export interface UsePaginationReturn {
  currentPage: Ref<number>
  pageSize: Ref<number>
  total: Ref<number>
  totalPages: ComputedRef<number>
  pageSizeOptions: Ref<number[]>
  hasPrev: ComputedRef<boolean>
  hasNext: ComputedRef<boolean>
  startIndex: ComputedRef<number>
  endIndex: ComputedRef<number>
  goTo: (page: number) => void
  prev: () => void
  next: () => void
  setPageSize: (size: number) => void
  setTotal: (total: number) => void
  reset: () => void
}

export function usePagination(options: UsePaginationOptions = {}): UsePaginationReturn {
  const {
    currentPage = 1,
    pageSize = 10,
    total = 0,
    pageSizeOptions = [10, 20, 50, 100]
  } = options

  const currentPageRef = ref(currentPage)
  const pageSizeRef = ref(pageSize)
  const totalRef = ref(total)
  const pageSizeOptionsRef = ref(pageSizeOptions)

  const initialOptions = {
    currentPage,
    pageSize,
    total
  }

  const totalPages = computed(() => {
    if (totalRef.value === 0) return 0
    return Math.ceil(totalRef.value / pageSizeRef.value)
  })

  const hasPrev = computed(() => currentPageRef.value > 1)

  const hasNext = computed(() => currentPageRef.value < totalPages.value)

  const startIndex = computed(() => {
    if (totalRef.value === 0) return 0
    return (currentPageRef.value - 1) * pageSizeRef.value
  })

  const endIndex = computed(() => {
    if (totalRef.value === 0) return 0
    return Math.min(currentPageRef.value * pageSizeRef.value, totalRef.value)
  })

  const goTo = (page: number): void => {
    if (page < 1) {
      currentPageRef.value = 1
    } else if (page > totalPages.value && totalPages.value > 0) {
      currentPageRef.value = totalPages.value
    } else {
      currentPageRef.value = page
    }
  }

  const prev = (): void => {
    if (hasPrev.value) {
      currentPageRef.value--
    }
  }

  const next = (): void => {
    if (hasNext.value) {
      currentPageRef.value++
    }
  }

  const setPageSize = (size: number): void => {
    pageSizeRef.value = size
    currentPageRef.value = 1
  }

  const setTotal = (total: number): void => {
    totalRef.value = total
    if (currentPageRef.value > totalPages.value && totalPages.value > 0) {
      currentPageRef.value = totalPages.value
    }
  }

  const reset = (): void => {
    currentPageRef.value = initialOptions.currentPage
    pageSizeRef.value = initialOptions.pageSize
    totalRef.value = initialOptions.total
  }

  watch(
    [pageSizeRef, totalRef],
    () => {
      if (currentPageRef.value > totalPages.value && totalPages.value > 0) {
        currentPageRef.value = totalPages.value
      }
    }
  )

  return {
    currentPage: currentPageRef,
    pageSize: pageSizeRef,
    total: totalRef,
    totalPages,
    pageSizeOptions: pageSizeOptionsRef,
    hasPrev,
    hasNext,
    startIndex,
    endIndex,
    goTo,
    prev,
    next,
    setPageSize,
    setTotal,
    reset
  }
}
