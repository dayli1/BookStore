
function TableStrokeUser({book}){
    return(
        <tr className="table__body-tr">
            <td className="table__body-title">
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
            </td>
            <td className="table__body-author">{book.author.name} {book.author.surname}</td>
            <td className="table__body-price">{book.price} ₽</td>
            
            {/* TODO: сделать статус заказа, а не книги. */}
            
            {/* <td>
                {book.available.id == 1 ? 
                <div className="table__body-available">
                    {book.available.name}
                </div> : 
                <div className="table__body-available-soon">
                    {book.available.name}
                </div>}
            </td>  */}
        </tr>
    )
}

export default TableStrokeUser
