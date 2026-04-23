import { ref, reactive, computed } from 'vue'
import type { Ref, ComputedRef } from 'vue'

export interface FormFieldRule {
  required?: boolean
  message?: string
  pattern?: RegExp
  validator?: (value: any) => boolean | Promise<boolean>
  trigger?: 'blur' | 'change'
}

export interface FormFieldConfig {
  value: any
  rules?: FormFieldRule[]
  label?: string
}

export interface FormConfig {
  [key: string]: FormFieldConfig
}

export interface FormFieldState {
  value: any
  error: string
  touched: boolean
  valid: boolean
  rules: FormFieldRule[]
}

export interface FormState {
  [key: string]: FormFieldState
}

export interface UseFormReturn {
  formState: Ref<FormState>
  values: ComputedRef<Record<string, any>>
  errors: ComputedRef<Record<string, string>>
  isValid: ComputedRef<boolean>
  isDirty: ComputedRef<boolean>
  setValue: (name: string, value: any) => void
  getValue: (name: string) => any
  setError: (name: string, message: string) => void
  clearError: (name: string) => void
  validateField: (name: string) => Promise<boolean>
  validate: () => Promise<boolean>
  reset: () => void
  setFieldTouched: (name: string) => void
}

export function useForm(config: FormConfig): UseFormReturn {
  const initialValues: Record<string, any> = {}
  const formState = ref<FormState>({})

  for (const key in config) {
    const field = config[key]
    initialValues[key] = field.value
    formState.value[key] = {
      value: field.value,
      error: '',
      touched: false,
      valid: true,
      rules: field.rules || []
    }
  }

  const values = computed(() => {
    const result: Record<string, any> = {}
    for (const key in formState.value) {
      result[key] = formState.value[key].value
    }
    return result
  })

  const errors = computed(() => {
    const result: Record<string, string> = {}
    for (const key in formState.value) {
      if (formState.value[key].error) {
        result[key] = formState.value[key].error
      }
    }
    return result
  })

  const isValid = computed(() => {
    for (const key in formState.value) {
      if (!formState.value[key].valid) {
        return false
      }
    }
    return true
  })

  const isDirty = computed(() => {
    for (const key in formState.value) {
      if (formState.value[key].touched) {
        return true
      }
    }
    return false
  })

  function setValue(name: string, value: any): void {
    if (formState.value[name]) {
      formState.value[name].value = value
    }
  }

  function getValue(name: string): any {
    return formState.value[name]?.value
  }

  function setError(name: string, message: string): void {
    if (formState.value[name]) {
      formState.value[name].error = message
      formState.value[name].valid = false
    }
  }

  function clearError(name: string): void {
    if (formState.value[name]) {
      formState.value[name].error = ''
      formState.value[name].valid = true
    }
  }

  function setFieldTouched(name: string): void {
    if (formState.value[name]) {
      formState.value[name].touched = true
    }
  }

  async function validateField(name: string): Promise<boolean> {
    const field = formState.value[name]
    if (!field) return true

    setFieldTouched(name)

    for (const rule of field.rules) {
      if (rule.required) {
        const value = field.value
        const isEmpty = value === undefined || value === null || value === '' ||
          (Array.isArray(value) && value.length === 0)
        
        if (isEmpty) {
          setError(name, rule.message || '此字段为必填项')
          return false
        }
      }

      if (rule.pattern && !rule.pattern.test(String(field.value))) {
        setError(name, rule.message || '格式不正确')
        return false
      }

      if (rule.validator) {
        const result = await rule.validator(field.value)
        if (!result) {
          setError(name, rule.message || '验证失败')
          return false
        }
      }
    }

    clearError(name)
    return true
  }

  async function validate(): Promise<boolean> {
    let allValid = true
    for (const key in formState.value) {
      const valid = await validateField(key)
      if (!valid) {
        allValid = false
      }
    }
    return allValid
  }

  function reset(): void {
    for (const key in formState.value) {
      formState.value[key].value = initialValues[key]
      formState.value[key].error = ''
      formState.value[key].touched = false
      formState.value[key].valid = true
    }
  }

  return {
    formState,
    values,
    errors,
    isValid,
    isDirty,
    setValue,
    getValue,
    setError,
    clearError,
    validateField,
    validate,
    reset,
    setFieldTouched
  }
}
