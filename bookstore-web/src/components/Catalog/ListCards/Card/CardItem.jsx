import {useNavigate} from 'react-router-dom';
import "./CardItem.css";
import { useState } from 'react';
import Button from "../../../UI/Button/Button"

function CardItem({book}){
    const navigate = useNavigate()
    const[isLoadingCover, setIsLoadingCover] = useState(false)

    const author = book?.author
    const displayAuthor = author?.id 
        ? `${author.name || ''} ${author.surname || ''}`
        : (author?.name || 'Автор неизвестен');

    return(
        <div className="catalog-card"
             onClick={() => navigate(`/books/${book.id}`)}>
            {isLoadingCover ? <CoverTemp title={book.title}/> :
                <img className="book-cover"
                    src={`/api/books/${book.id}/cover`}
                    alt={`Обложка книги ${book.title}`}
                    loading="lazy"
                    onError={() => setIsLoadingCover(true)}
                />}
            <p className="book-title">{book.title}</p>
            <div className="book-content">
                <p className='book-author'>{displayAuthor}</p>
                <div className='book-genre-year'>
                    <div className='book-genre'>
                        <p className='book-genre-title'>Жанр</p>
                        <p className='book-genre-name'>{book.genre?.name || "—"}</p>
                    </div>
                    <div className='book-year'>
                        <p className='book-year-title'>Год</p>
                        <p className='book-year-number'>{book.year}</p>
                    </div>
                </div>
                <p className="book-price">{book.price} руб.</p>
                <Button
                    onClick={() => navigate(`/books/${book.id}`)}
                    children={"Подробнее"}/>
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
