import ManagePage from "../ManagePage"

function OrderPage(){
    return(
        <ManagePage
            location={"order"}
            topTextBanner={"панель администратора"}
            middleTextBanner={"Управление заказами"}
            bottomTextBanner={"Модерируйте заказами пользователей, подтверждая или отклоняя запросы на покупки книг."}
            />
    )
}

export default OrderPage
