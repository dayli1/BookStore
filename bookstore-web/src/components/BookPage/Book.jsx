import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import api from "../../api";
import AboutAuthor from "./AboutAuthor";
import BookContent from "./BookContent";

import "./Book.css"


function Book(){
    const {id} = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        api.get(`/books/${id}`)
            .then(res => setBook(res.data))
            .catch(err => console.log(err));
  }, [id]);

    if (!book) {
        return <div style={{ padding: '120px', textAlign: 'center' }}>Загрузка книги...</div>;
    }

  return(
    <>
        <p className="book-path">Каталог / {book.genre.name} / {book.title}</p>
        <BookContent book={book}/>
        <AboutAuthor author={book.author}/>
    </>
  )
}

export default Book