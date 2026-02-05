import Button from "./Button"
const AddWordForm = (props) => {
    const{
        classForm = 'dictionary__form',
        classDive = 'dictionary__field field',
        classLabel= 'field__label',
        classInput= 'field__input',
        htmlFor1,
        htmlFor2,
        id1="english-word",
        id2="translation",
        placeholder = " ",
        autoComplete = "off",
        label1,
        label2,
    } = props
    return (<form className={classForm}>
        <div className={classDive}>
          <label className={classLabel} htmlFor={htmlFor1}>
            {label1}
          </label>
          <input
            className={classInput}
            id={id1}
            placeholder={placeholder}
            autoComplete={autoComplete}
          />
        </div>
        <div className={classDive}>
          <label className={classLabel} htmlFor={htmlFor2}>
            {label2}
          </label>
          <input
            className={classInput}
            id={id2}
            placeholder={placeholder}
            autoComplete={autoComplete}
          />
        </div>
        <Button className="button" type="submit" label="Add wor"></Button>
      </form>)
}
export default AddWordForm