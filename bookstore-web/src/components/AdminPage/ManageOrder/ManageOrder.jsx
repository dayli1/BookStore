import "./ManageOrder.css"
import AdminPage from "../AdminPage"
import SummaryOrder from "../Summary/SummaryOrder"

function ManageOrder(){
    return(
        <>
            <AdminPage 
                isOrderPage={true}
                topTextBanner={"панель администратора"}
                middleTextBanner={"Управление заказами"}
                bottomTextBanner={"Модерируйте заказами пользователей, подтверждая или отклоняя запросы на покупки книг."}
                />
        </>
        
    )
}

export default ManageOrder