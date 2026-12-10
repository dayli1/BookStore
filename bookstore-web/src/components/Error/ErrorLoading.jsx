import "./ErrorBlock.css"

function ErrorLoading(){
    return(
        <div className="error-screen">
            <div className="error">
                <p className="error__title">Ой... Что-то не так.</p>
                <p className="error__hint">Кажется, при загрузке произошла ошибка. Приносим свои извинения!</p>
            </div>
        </div>

    )
}

export default ErrorLoading
