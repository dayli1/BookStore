import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import api from "../../api";
import AboutAuthor from "./AboutAuthor";
import BookContent from "./BookContent";

import "./Book.css"
import ErrorBlock from "../Error/ErrorBlock";
import Error404 from "../Error/Error404";


function Book(){
    const {id} = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        api.get(`/books/${id}`)
            .then(res => setBook(res.data))
            .catch(err => console.log(err));
  }, [id]);

    if (!book) {
        return <Error404 />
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