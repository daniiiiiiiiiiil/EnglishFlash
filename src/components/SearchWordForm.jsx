const SearchWordForm = (props) => {
  const {
    formClass = 'dictionary__form',
    fieldClass = 'dictionary__field field',
    labelClass = 'field__label',
    inputClass = 'field__input',
    htmlFor,
    id,
    label,
    placeholder = ' ',
    autoComplete = 'off',
    type = 'search',
    value = '',
    onChange
  } = props

   return (
    <form className={formClass} onSubmit={(e) => e.preventDefault()}>
      <div className={fieldClass}>
        <label className={labelClass} htmlFor={htmlFor}>
          {label}
        </label>
        <input
          className={inputClass}
          id={id}
          placeholder={placeholder}
          autoComplete={autoComplete}
          type={type}
          value={value}
          onChange={onChange}
        />
      </div>
    </form>
  )
}

export default SearchWordForm
