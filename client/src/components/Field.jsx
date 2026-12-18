export default function Field({
  label,
  as: Input = 'input',
  className = '',
  ...inputProps
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <Input required className="field" {...inputProps} />
    </label>
  )
}
