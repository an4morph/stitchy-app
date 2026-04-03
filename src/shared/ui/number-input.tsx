import { type InputHTMLAttributes, forwardRef, useId } from "react"
import { FieldWrapper } from "./field-wrapper"

type NumberInputProps = {
  label?: string
  error?: string
  wrapperClassName?: string
  labelClassName?: string
  errorClassName?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, "type">

const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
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

    return (
      <FieldWrapper
        label={label}
        error={error}
        htmlFor={inputId}
        className={wrapperClassName}
        labelClassName={labelClassName}
        errorClassName={errorClassName}
      >
        <input
          ref={ref}
          id={inputId}
          type="number"
          className={`rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
              : ""
          } ${className}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...rest}
        />
      </FieldWrapper>
    )
  },
)

NumberInput.displayName = "NumberInput"

export { NumberInput }
export type { NumberInputProps }
