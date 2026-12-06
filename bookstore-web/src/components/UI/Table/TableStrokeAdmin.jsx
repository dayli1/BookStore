import { Link } from "react-router-dom";

function TableStrokeAdmin({item}){
    const book = item?.book || item;

    if(!book) return;
    
    return(
        <tr className="table__body-tr">
            <td className="table__body-title">
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
            </td>
            <td className="table__body-author">{book.author?.name} {book.author?.surname}</td>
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