const Button = (props) =>{
    const{
        className = '',
        arial_label,
        type,
        title,
        label
    } = props
    return(<button
              className={className}
              aria-label={arial_label}
              type={type}
              title={title}
            >{label}</button>)
}
export default Button