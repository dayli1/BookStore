import {Link} from 'react-router-dom';

import "./ListCards.css";
import { useState } from 'react';
import Button from '../../UI/Button/Button';

function CardItem({book}){
    const[isLoadingCover, setIsLoadingCover] = useState(false)

    return(
        <div className="list-cards__book">
            {isLoadingCover ? <CoverTemp title={book.title}/> : 
                <img className="book-cover" 
                    src={`http://localhost:8080/api/books/${book.id}/cover`} 
                    alt={`Обложка книги ${book.title}`}
                    loading="lazy"
                    onError={() => setIsLoadingCover(true)}
                />}
            <p className="book-title">{book.title}</p>
            <div className="book-content">
                <p className="book-author">{book.author.surname} {book.author.name}</p>
                <p className="book-price">{book.price} руб.</p>
                <Link to={"/books/"+book.id}>
                    <Button children={"Подробнее"}/>
                </Link>
            </div>
            
        </div>
    )
}

function CoverTemp({title}){
    return(
        <div className='book-cover-temp'>
            <p className='book-cover-temp-title'>{title}</p>
            <p className='book-cover-temp-footer'>книголист<br/>наш каталог</p>
        </div>
    )
}

export default CardItem