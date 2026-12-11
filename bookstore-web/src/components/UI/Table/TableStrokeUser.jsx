import { useState } from "react"
import DetailWindow from "./DetailWindow"

function TableStrokeUser({order}){
    const book = order?.book
    const status = order?.status
    const [open, setOpen] = useState(false)
    const author = [book?.author?.name, book?.author?.surname].filter(Boolean).join(" ")

    if(!order || !book) return null;

    return(
        <tr className="table__body-tr">
            <td className="table__body-title"
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}>
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
                {open && <DetailWindow item={book} />}
            </td>
            <td className="table__body-author" title={author}>{author || "—"}</td>
            <td className="table__body-price">{book.price} ₽</td>

            <td>
                {status?.id === 1 ?
                <div className="table__body-available">
                    {status?.name}
                </div> :
                <div className="table__body-available-soon">
                    {status?.name || "Неизвестно"}
                </div>}
            </td>
        </tr>
    )
}

export default TableStrokeUser
