import type { ReactNode } from "react"

type FieldWrapperProps = {
  label?: string
  error?: string
  htmlFor?: string
  className?: string
  labelClassName?: string
  errorClassName?: string
  children: ReactNode
}

const FieldWrapper = ({
  label,
  error,
  htmlFor,
  className = "",
  labelClassName = "",
  errorClassName = "",
  children,
}: FieldWrapperProps) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label
          htmlFor={htmlFor}
          className={`text-sm font-medium text-gray-700 dark:text-gray-300 ${labelClassName}`}
        >
          {label}
        </label>
      )}
      {children}
      {error && (
        <p role="alert" className={`text-sm text-red-500 ${errorClassName}`}>
          {error}
        </p>
      )}
    </div>
  )
}

export { FieldWrapper }
export type { FieldWrapperProps }
