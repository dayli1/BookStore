import { useEffect, useState } from "react"
import NavigationListCards from "./NavigationListCards"
import Cards from "./Cards";
import api from "../../../api";

import "./ListCards.css";
import ErrorLoading from "../../Error/ErrorLoading";

function ListCards({selectedGenre = "0", selectedSort = "0", input = ''}){
    const [currentPage, setCurrentPage] = useState(1)
    const [books, setBooks] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect(()=>{
        api.get('/books/all')
            .then(response => {
                setBooks(response.data)
                setIsLoading(false)
            })
            .catch(err => {
                console.log(err)
                setHasError(true)
                setIsLoading(false)
            })
    }, [])

    // Обработка жанра и сортировки
    useEffect(()=>{
        const isGenreDefault = selectedGenre === "-1" || selectedGenre?.id === 0 || selectedGenre === 0;
        const isSortDefault = selectedSort === "-1" || selectedSort?.id === 0 || selectedSort === 0;

        if (isGenreDefault && isSortDefault) return;

        setHasError(false)
        setIsLoading(true)

        const sortId = selectedSort?.id ?? selectedSort ?? "-1";
        const genreId = selectedGenre?.id ?? selectedGenre ?? "-1";

        api.get(`/books/sorts/${sortId}/${genreId}`)
            .then(resp => {
                setItems(resp.data || [])
                setIsLoading(false)
            })
            .catch(err => {
                console.error(err)
                setIsLoading(false)
                setHasError(true)
            })
    }, [selectedGenre, selectedSort])

   useEffect(() => {
        const search = input.trim();

        if (!search) {
            setHasError(false);
            api.get('/books/all')
                .then(resp => setBooks(resp.data))
                .catch(err => setHasError(true));
            return;
        }

        setHasError(false);

        const timer = setTimeout(() => {
            api.get(`/books/sorts/input/${encodeURIComponent(search)}`)
                .then(resp => setBooks(resp.data))
                .catch(err => {
                    console.error(err);
                    setHasError(true);
                });
        }, 400);

        return () => clearTimeout(timer);
    }, [input]);


    if (isLoading && !hasError){
        return(
            <div className="list-cards-loading">
                <p>Достаем книги с полок... Перелистываем страницы...</p><br></br>
                <p>Пожалуйста, подождите пару мгновений. Обычно, загрузка быстрая.</p>
            </div>
        )
    }

    if(hasError){
        return(<ErrorLoading />)
    }

    const booksPerPage = 10
    const startIndex = (currentPage - 1) * booksPerPage
    const booksToShow = books.slice(startIndex, startIndex + booksPerPage)

    return (
        <>
            <Cards books={booksToShow}/>
            <NavigationListCards 
                books={books} 
                page={currentPage} 
                onPageChange={setCurrentPage} 
                booksToShow={booksToShow}
                startIndex={startIndex}/>
        </>
    )
}

export default ListCards