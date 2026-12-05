import AdminPage from "./AdminPage"
import { useNavigate } from "react-router-dom"
import Button from "../UI/Button/Button"

function ManageBooks(){
    const navigate = useNavigate()

    return(
        <AdminPage 
            topTextBanner={"панель администратора"}
            middleTextBanner={"Управление каталогом"}
            bottomTextBanner={"Добавляйте книги, обновляйте цены и следите за наличием."}
            childrenBanner={<Button 
                        onClick={() => navigate("/manage-book")}
                        children={"Добавить книгу"}/>}/>
    )
}

export default ManageBooks