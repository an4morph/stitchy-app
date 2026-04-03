type ValidationRule = {
  test: (value: string) => boolean
  message: string
}

const required = (fieldName: string): ValidationRule => ({
  test: (value) => value.trim().length > 0,
  message: `${fieldName} is required`,
})

const minLength = (fieldName: string, min: number): ValidationRule => ({
  test: (value) => value.length >= min,
  message: `${fieldName} must be at least ${min} characters`,
})

const hasUpperCase = (fieldName: string): ValidationRule => ({
  test: (value) => /[A-Z]/.test(value),
  message: `${fieldName} must contain at least one uppercase letter`,
})

const hasLowerCase = (fieldName: string): ValidationRule => ({
  test: (value) => /[a-z]/.test(value),
  message: `${fieldName} must contain at least one lowercase letter`,
})

const hasNumber = (fieldName: string): ValidationRule => ({
  test: (value) => /\d/.test(value),
  message: `${fieldName} must contain at least one number`,
})

const hasSpecialChar = (fieldName: string): ValidationRule => ({
  test: (value) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value),
  message: `${fieldName} must contain at least one special character`,
})

const validate = (value: string, rules: ValidationRule[]): string | null => {
  for (const rule of rules) {
    if (!rule.test(value)) {
      return rule.message
    }
  }
  return null
}

export {
  validate,
  required,
  minLength,
  hasUpperCase,
  hasLowerCase,
  hasNumber,
  hasSpecialChar,
}
export type { ValidationRule }
