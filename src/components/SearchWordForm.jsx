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
    type = 'search'
  } = props

  return (
    <form className={formClass}>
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
        />
      </div>
    </form>
  )
}

export default SearchWordForm
