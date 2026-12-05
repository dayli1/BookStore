import { useEffect, useState } from "react"
import NavigationListCards from "./NavigationListCards"
import Cards from "./Cards";
import api from "../../../api";

import "./ListCards.css";

function ListCards({selectedGenre = "0", selectedSort = "0", input = ''}){
    const [currentPage, setCurrentPage] = useState(1)
    const [books, setBooks] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        api.get('/books/all')
            .then(response => {
                setBooks(response.data)
                setIsLoading(false)
            })
            .catch(err => {
                console.log(err)
                setIsLoading(true)
            })
    }, [])

    useEffect(()=>{
        if(selectedGenre == "-1" && selectedSort.id == 0)
            return;

        const sortId = selectedSort?.id || selectedSort || -1; 
        const genreId = selectedGenre?.id || selectedGenre || -1;

        api.get(`/books/sorts/${sortId}/${genreId}`)
            .then(resp => setBooks(resp.data))
            .catch(err => console.error(err))
    }, [selectedGenre, selectedSort])

    useEffect(() => {
        const search = input.trim();

        if (!search) return;

        const timer = setTimeout(() => {
            api.get(`/books/sorts/input/${encodeURIComponent(search)}`)
                .then(resp => setBooks(resp.data))
                .catch(err => console.error(err));
        }, 400);

        return () => clearTimeout(timer);
    }, [input]);

    if (isLoading){
        return(
            <div className="list-cards-loading">
                <p>Достаем книги с полок... Перелистываем страницы...</p><br></br>
                <p>Пожалуйста, подождите пару мгновений. Обычно, загрузка быстрая.</p>
            </div>
        )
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