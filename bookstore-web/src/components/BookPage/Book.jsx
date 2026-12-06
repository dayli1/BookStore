import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import api from "../../api";
import AboutAuthor from "./AboutAuthor";
import BookContent from "./BookContent";

import "./Book.css"
import Error404 from "../Error/Error404";

function Book(){
  const {id} = useParams();
  const [book, setBook] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
      api.get(`/books/${id}`)
          .then(res => setBook(res.data))
          .catch(error => {
            console.error(error);
            if(error.status == 404){
              setHasError(true)
            }
          });
  }, [id]);

  if (!book) {
    return <div style={{ padding: '120px', textAlign: 'center' }}>Загрузка...</div>;
  }

  if(hasError){
    return (<Error404 />)
  }

  return(
    <>
        <p className="book-path">Каталог / {book.genre?.name} / {book.title}</p>
        <BookContent book={book}/>
        <AboutAuthor author={book.author}/>
    </>
  )
}

export default Book