import "./ManageBlock.css"

function InputField({title, placeholder, type = "text", isRequired = false, value, onChange, uncorrectState, isDisabled = false}){
    return(
        <div className="form__two-inputs">
            <div>
                <p className="form__two-inputs-title">{title} {isRequired ? '*' : ''}</p>
                <input
                    className={uncorrectState ? "input-failed" :"input"}
                    type={type} 
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    disabled={isDisabled}/>
                {uncorrectState ? <p className="input-failed-hint">Поле заполнено неверно!</p> : <></>}
            </div>
        </div>
    )
}

export default InputField