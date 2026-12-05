import Block from "./Block"
import "./DeliverAndOrder.css"

function DeliverAndOrder(){
    return(
        <div className="deliver-page">
            <p className="deliver-page__title">Доставка и заказ</p>
            <div className="deliver-page-blocks">
                <Block
                    title={"Оформление"}
                    content={"Нажмите «Запросить покупку» на странице книги. Заказ сформируется и мгновенно уйдет на проверку администратору"}/>
                <Block
                    title={"Модерация"}
                    content={"Администратор проверит наличие книги на складе и подтвердит ваш заказ. Статус заказа обновится в разделе «Мои книги»"}/>
                <Block
                    title={"Без оплаты"}
                    content={"Это демо-версия магазина. Реальные средства не списываются. После одобрения заказа статус изменится на «Выслан»."}/>
            </div>

            <p className="deliver-page__hint">Обратите внимание: магазин работает в демонстрационном режиме. Все заказы и доставка являются имитацией для учебного проекта</p>
            
        </div>
    )
}

export default DeliverAndOrder