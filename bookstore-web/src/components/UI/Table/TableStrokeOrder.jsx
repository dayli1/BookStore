import "./Table.css"
import api from "../../../api"
import { useState } from "react"
import DetailWindow from "./DetailWindow"

function TableStrokeOrder({order, onRefreshList}){
    const book = order?.book
    const user = order?.user
    const status = order?.status
    const [flag, setFlag] = useState(false)
    const [open, setOpen] = useState(false)

    if(!book || !order || !status || !user) return null;

    const handleConfirm = (orderToConfirm) => {
        api.patch(`/order/confirm/${orderToConfirm.id}`)
            .then(() => {
                onRefreshList(!flag)
                setFlag(!flag)
            })
            .catch(error => console.log(error))
    }

    const handleCancel = (orderToCancel) => {
        api.patch(`/order/cancel/${orderToCancel.id}`)
            .then(() => {
                onRefreshList(!flag)
                setFlag(!flag)
            })
            .catch(error => console.log(error))
    }

    let statusClass = "";
    if (status.id === 1) statusClass = "table__body-status-performing";
    else if (status.id === 2) statusClass = "table__body-status-issued";
    else if (status.id === 3) statusClass = "table__body-status-cancel";

    return(
        <tr className="table__body-tr">
            <td className="table__body-title"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}>
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
                {open && <DetailWindow item={book} />}
            </td>
            <td className="table__body-author">{user.email}</td>
            <td className="table__body-price">{book.price} ₽</td>

            <td className={statusClass}>{status.name}</td>

            {status.id === 1 ? (
                <td>
                    <div className="table__body-action">
                        <p className="table__body-button-confirm" onClick={() => handleConfirm(order)}>Подтвердить</p>
                        <p className="table__body-button-cancel" onClick={() => handleCancel(order)}>Отказать</p>
                    </div>
                </td>
            ) : (
                <td></td>
            )}
        </tr>
    )
}

export default TableStrokeOrder
