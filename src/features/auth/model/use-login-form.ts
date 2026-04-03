import { useState, type FormEvent } from "react"
import {
  validate,
  required,
  minLength,
  hasUpperCase,
  hasLowerCase,
  hasNumber,
  hasSpecialChar,
} from "@/shared/lib"

type LoginFormErrors = {
  login: string | null
  password: string | null
}

const LOGIN_RULES = [required("Login"), minLength("Login", 3)]

const PASSWORD_RULES = [
  required("Password"),
  minLength("Password", 8),
  hasUpperCase("Password"),
  hasLowerCase("Password"),
  hasNumber("Password"),
  hasSpecialChar("Password"),
]

const useLoginForm = (onSuccess: () => void) => {
  const [login, setLogin] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<LoginFormErrors>({
    login: null,
    password: null,
  })

  const validateForm = (): boolean => {
    const loginError = validate(login, LOGIN_RULES)
    const passwordError = validate(password, PASSWORD_RULES)

    setErrors({ login: loginError, password: passwordError })

    return !loginError && !passwordError
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      onSuccess()
    }
  }

  return {
    login,
    setLogin,
    password,
    setPassword,
    errors,
    handleSubmit,
  }
}

export { useLoginForm }
