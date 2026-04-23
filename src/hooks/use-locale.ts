import { ref, inject, provide, type Ref } from 'vue'

export interface LocaleMessages {
  [key: string]: string | LocaleMessages
}

export interface LocaleConfig {
  locale: string
  messages: {
    [locale: string]: LocaleMessages
  }
}

const LOCALE_KEY = Symbol('uni-components-locale')

const defaultMessages: { [locale: string]: LocaleMessages } = {
  'zh-CN': {
    confirm: '确定',
    cancel: '取消',
    loading: '加载中...',
    noData: '暂无数据',
    noMore: '没有更多了',
    pullRefresh: '下拉刷新',
    releaseRefresh: '释放刷新',
    refreshing: '刷新中...',
    selectAll: '全选',
    clear: '清空',
    search: '搜索',
    placeholder: '请输入内容',
    datePicker: {
      confirm: '确定',
      cancel: '取消',
      placeholder: '请选择日期',
      year: '年',
      month: '月',
      day: '日',
      hour: '时',
      minute: '分',
      second: '秒'
    },
    timePicker: {
      confirm: '确定',
      cancel: '取消',
      placeholder: '请选择时间'
    },
    areaPicker: {
      confirm: '确定',
      cancel: '取消',
      placeholder: '请选择地区'
    },
    uploader: {
      upload: '上传',
      preview: '预览',
      delete: '删除',
      reupload: '重新上传'
    }
  },
  'en-US': {
    confirm: 'Confirm',
    cancel: 'Cancel',
    loading: 'Loading...',
    noData: 'No Data',
    noMore: 'No More',
    pullRefresh: 'Pull to Refresh',
    releaseRefresh: 'Release to Refresh',
    refreshing: 'Refreshing...',
    selectAll: 'Select All',
    clear: 'Clear',
    search: 'Search',
    placeholder: 'Please input',
    datePicker: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      placeholder: 'Select Date',
      year: 'Year',
      month: 'Month',
      day: 'Day',
      hour: 'Hour',
      minute: 'Minute',
      second: 'Second'
    },
    timePicker: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      placeholder: 'Select Time'
    },
    areaPicker: {
      confirm: 'Confirm',
      cancel: 'Cancel',
      placeholder: 'Select Area'
    },
    uploader: {
      upload: 'Upload',
      preview: 'Preview',
      delete: 'Delete',
      reupload: 'Reupload'
    }
  }
}

export function useLocale() {
  const currentLocale = ref<string>('zh-CN')
  const messages = ref<{ [locale: string]: LocaleMessages }>({ ...defaultMessages })

  const t = (key: string): string => {
    const keys = key.split('.')
    let result: any = messages.value[currentLocale.value]
    
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k]
      } else {
        return key
      }
    }
    
    return typeof result === 'string' ? result : key
  }

  const setLocale = (locale: string): void => {
    currentLocale.value = locale
  }

  const getLocale = (): string => {
    return currentLocale.value
  }

  const addMessages = (locale: string, newMessages: LocaleMessages): void => {
    messages.value[locale] = {
      ...messages.value[locale],
      ...newMessages
    }
  }

  return {
    currentLocale,
    messages,
    t,
    setLocale,
    getLocale,
    addMessages
  }
}

export function provideLocale(config: LocaleConfig): void {
  const { currentLocale, messages, t, setLocale, getLocale, addMessages } = useLocale()
  
  if (config.locale) {
    currentLocale.value = config.locale
  }
  
  if (config.messages) {
    for (const locale in config.messages) {
      if (Object.prototype.hasOwnProperty.call(config.messages, locale)) {
        messages.value[locale] = {
          ...messages.value[locale],
          ...config.messages[locale]
        }
      }
    }
  }
  
  provide(LOCALE_KEY, {
    currentLocale,
    messages,
    t,
    setLocale,
    getLocale,
    addMessages
  })
}

export function injectLocale() {
  const locale = inject(LOCALE_KEY)
  
  if (!locale) {
    const defaultLocale = useLocale()
    provide(LOCALE_KEY, defaultLocale)
    return defaultLocale
  }
  
  return locale as ReturnType<typeof useLocale>
}
