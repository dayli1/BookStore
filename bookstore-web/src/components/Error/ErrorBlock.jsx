import { useNavigate } from "react-router-dom"
import Button from "../UI/Button/Button"
import "./ErrorBlock.css"

function ErrorBlock({code, title, hint}){
    const navigate = useNavigate()

    return(
        <div className="main-content">
            <div className="error">
                <p className="error__code">{code}</p>
                <p className="error__title">{title}</p>
                <p className="error__hint">{hint}</p>
                <Button 
                    children={"Вернуться в каталог"} 
                    onClick={() => navigate('/catalog')}/>
            </div>
        </div>
    )
}

export default ErrorBlock