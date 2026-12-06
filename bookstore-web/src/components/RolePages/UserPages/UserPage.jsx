import { useNavigate } from "react-router-dom"
import ManagePage from "../ManagePage"
import Button from "../../UI/Button/Button"

function UserPage(){
    const navigate = useNavigate()

    return(
        <ManagePage 
            location={"user"}
            topTextBanner={"Личный кабинет"}
            middleTextBanner={"История заказов"}
            bottomTextBanner={"После покупки книг из каталога, они попадают сюда, где вы можете отслеживать статус заказа."}
            childrenBanner={<Button 
                        onClick={() => navigate("/catalog")}
                        children={"В каталог"}/>}/>
    )
}

export default UserPage