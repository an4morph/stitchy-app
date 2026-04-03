import { type InputHTMLAttributes, forwardRef, useId } from "react"

type CheckboxProps = {
  label?: string
  error?: string
  labelClassName?: string
  errorClassName?: string
  wrapperClassName?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      error,
      labelClassName = "",
      errorClassName = "",
      wrapperClassName = "",
      className = "",
      id,
      ...rest
    },
    ref,
  ) => {
    const generatedId = useId()
    const inputId = id ?? generatedId

    return (
      <div className={`flex flex-col gap-1 ${wrapperClassName}`}>
        <div className="flex items-center gap-2">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className={`h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 ${className}`}
            aria-invalid={!!error}
            {...rest}
          />
          {label && (
            <label
              htmlFor={inputId}
              className={`text-sm text-gray-700 dark:text-gray-300 ${labelClassName}`}
            >
              {label}
            </label>
          )}
        </div>
        {error && (
          <p role="alert" className={`text-sm text-red-500 ${errorClassName}`}>
            {error}
          </p>
        )}
      </div>
    )
  },
)

Checkbox.displayName = "Checkbox"

export { Checkbox }
export type { CheckboxProps }
