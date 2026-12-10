import "./Button.css"

function Button({children, variant = "default", onClick, disabled = false, className = ""}){
    return(
        <button
            className={`button button-${variant} ${className}`.trim()}
            onClick={onClick}
            disabled={disabled}>
            {children}
        </button>
    )
}

export default Button
