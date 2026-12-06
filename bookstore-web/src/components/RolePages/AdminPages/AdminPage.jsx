import { useNavigate } from "react-router-dom"
import ManagePage from "../ManagePage"
import Button from "../../UI/Button/Button"

function AdminPage(){
    const navigate = useNavigate()

    return(
        <ManagePage
            location={"admin"}
            topTextBanner={"панель администратора"}
            middleTextBanner={"Управление каталогом"}
            bottomTextBanner={"Добавляйте книги, обновляйте цены и следите за наличием."}
            childrenBanner={<Button 
                        onClick={() => navigate("/manage-book")}
                        children={"Добавить книгу"}/>}/>
    )
}

export default AdminPage