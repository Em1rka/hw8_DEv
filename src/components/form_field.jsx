export function FormField({
  id,
  label,
  type = 'text',
  placeholder,
  register,
  rules,
  error,
  autoComplete,
}) {
  const inputClassName = error
    ? 'register_input register_input_error'
    : 'register_input'

  return (
    <div className="register_field">
      <label className="register_label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={inputClassName}
        {...register(id, rules)}
      />
      <p className="register_error">{error?.message || ' '}</p>
    </div>
  )
}
