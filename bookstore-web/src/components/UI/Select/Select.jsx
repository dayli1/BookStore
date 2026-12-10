import "./Select.css"

function Select({children, variant = "default", onChange, value, className = "", ...props}){
    return(
        <select
            className={className ? `${className}-${variant}` : `select-${variant}`}
            value={value}
            onChange={onChange}
            {...props}>
            {children}
        </select>
    )
}

export default Select
