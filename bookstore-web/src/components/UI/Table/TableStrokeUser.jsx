function TableStrokeUser({order}){
    const book = order?.book
    const status = order?.status

    if(!order || !book) return null; 

    return(
        <tr className="table__body-tr">
            <td className="table__body-title">
                <p>{book.title}</p>
                <p className="table__body-isbn">{book.isbn}</p>
            </td>
            <td className="table__body-author">{book.author?.name} {book.author?.surname}</td>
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