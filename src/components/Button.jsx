const Button = (props) =>{
    const{
        className = '',
        arial_label,
        type,
        title,
        label,
        onClick
    } = props
    return(<button
              className={className}
              aria-label={arial_label}
              type={type}
              title={title}
              onClick={onClick}
            >{label}</button>)
}
export default Button