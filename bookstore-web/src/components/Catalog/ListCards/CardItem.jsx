import {useNavigate} from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

import "./ListCards.css";
import { useState } from 'react';
import Button from '../../UI/Button/Button';

function CardItem({book}){
    const navigate = useNavigate()
    const[isLoadingCover, setIsLoadingCover] = useState(false)

    return(
        <div className="list-cards__book">
            {isLoadingCover ? <CoverTemp title={book.title}/> : 
                <img className="book-cover" 
                    src={`${API_URL}/books/${book.id}/cover`} 
                    alt={`Обложка книги ${book.title}`}
                    loading="lazy"
                    onError={() => setIsLoadingCover(true)}
                />}
            <p className="book-title">{book.title}</p>
            <div className="book-content">
                <p className="book-author">{book.author?.surname} {book.author?.name}</p>
                <p className="book-price">{book.price} руб.</p>
                <Button onClick={() => navigate(`/books/${book.id}`)} children={"Подробнее"}/>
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