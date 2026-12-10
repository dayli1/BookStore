import CardItem from "./CardItem";

import "../ListCards.css";

function Cards({books}){
    return (
        <div className="list-cards">
            {books.map(book =>(
                <CardItem key={book.id} book={book}/>
            ))}
        </div>
    )
}

export default Cards
