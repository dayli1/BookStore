import Button from "../../UI/Button/Button"
import "./TableStrokeOrder.css"

function TableStrokeOrder({order, onConfirm, onCancel}){
    const book = order.book
    const user = order.user
    const status = order.status

    return(
        <tr className="table__body-tr">
            <td className="table__body-title">
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
            </td>
            <td className="table__body-author">{user.email}</td>
            <td className="table__body-price">{book.price} ₽</td>

            
            <td 
                className={status.id == 1 ? "table__body-status-performing"
                            : status.id == 2 ? "table__body-status-issued"
                            : status.id == 3 ? "table__body-status-cancel" : <></>}>{status.name}</td>
            
            {status.id == 2 ? <></>
            : status.id == 3 ? <></>: <td>
                <div className="table__body-action">
                    <p className="table__body-button-confirm" onClick={() => onConfirm(order)}>Подтвердить</p>
                    <p className="table__body-button-cancel" onClick={() => onCancel(order)}>Отказать</p>
                </div>
            </td>}
            
            
        </tr>
    )
}

export default TableStrokeOrder