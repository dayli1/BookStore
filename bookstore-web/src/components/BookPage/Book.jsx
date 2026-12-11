import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../../api";
import AboutAuthor from "./AboutAuthor";
import BookContent from "./BookContent";
import "./Book.css"
import Error404 from "../Error/Error404";

function Book(){
    const {id} = useParams();
    const navigate = useNavigate()
    const [book, setBook] = useState(null);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        api.get(`/books/${id}`)
            .then(res => setBook(res.data))
            .catch(error => {
                console.error(error);
                if(error.response?.status == 404){
                    setHasError(true)
                }
            });
    }, [id]);

    if(hasError){
        return (<Error404 />)
    }

    if (!book) {
        return <div style={{ padding: '120px 0', textAlign: 'center' }}>Загрузка...</div>;
    }

    return(
        <>
            <div className="book-path">
                <span onClick={() => navigate('/catalog')}>Каталог</span> / {book.genre?.name} / {book.title}
            </div>
            <BookContent book={book}/>
            {book.author?.id ? <AboutAuthor author={book.author}/> : <></>}
        </>
    )
}

export default Book
