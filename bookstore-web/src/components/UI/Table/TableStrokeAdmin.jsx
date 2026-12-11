import { Link } from "react-router-dom";
import { useState } from "react";
import DetailWindow from "./DetailWindow";

function TableStrokeAdmin({item}){
    const book = item?.book || item;
    const [open, setOpen] = useState(false);
    const author = [book?.author?.name, book?.author?.surname].filter(Boolean).join(" ");

    if(!book) return;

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
                {book.available.id == 1 ?
                <div className="table__body-available">
                    {book.available.name}
                </div> :
                <div className="table__body-available-soon">
                    {book.available.name}
                </div>}
            </td>
            <td className="table__body-edit">
                <Link to={`/manage-book/${book.id}`}>Изменить</Link>
            </td>
        </tr>
    )
}

export default TableStrokeAdmin
