import { type InputHTMLAttributes, forwardRef, useId, useState } from "react"
import { FieldWrapper } from "./field-wrapper"

type PasswordInputProps = {
  label?: string
  error?: string
  wrapperClassName?: string
  labelClassName?: string
  errorClassName?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      label,
      error,
      wrapperClassName,
      labelClassName,
      errorClassName,
      className = "",
      id,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const [visible, setVisible] = useState(false)

    const toggleVisibility = () => {
      setVisible((prev) => !prev)
    }

    return (
      <FieldWrapper
        label={label}
        error={error}
        htmlFor={inputId}
        className={wrapperClassName}
        labelClassName={labelClassName}
        errorClassName={errorClassName}
      >
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            className={`w-full rounded-md border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 ${
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                : ""
            } ${className}`}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...rest}
          />
          <button
            type="button"
            onClick={toggleVisibility}
            className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label={visible ? "Hide password" : "Show password"}
          >
            {visible ? "🙈" : "👁"}
          </button>
        </div>
      </FieldWrapper>
    )
  },
)

PasswordInput.displayName = "PasswordInput"

export { PasswordInput }
export type { PasswordInputProps }
