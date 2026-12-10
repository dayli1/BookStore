import { useEffect, useState } from "react"
import NavigationListCards from "./Navigation/NavigationListCards"
import Cards from "./Card/Cards";
import api from "../../../api";

import "./ListCards.css";
import ErrorLoading from "../../Error/ErrorLoading";

function ListCards({selectedGenre = "-1", selectedSort = "-1", input = ''}){
    const [currentPage, setCurrentPage] = useState(1)
    const [books, setBooks] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect(()=>{
        const search = input.trim();
        const genreId = selectedGenre?.id ?? selectedGenre;
        const sortId = selectedSort?.id ?? selectedSort;

        setHasError(false);
        setIsLoading(true);
        setCurrentPage(1);

        let url = '/books/all';

        if (search !== "") {
            url = `/books/sorts/input/${encodeURIComponent(search)}`;
        } else if (genreId != -1 || sortId != -1) {
            url = `/books/sorts/${sortId}/${genreId}`;
        }

        if (search !== "") {
            const timer = setTimeout(() => {
                api.get(url)
                    .then(resp => {
                        setBooks(resp.data || []);
                        setIsLoading(false);
                    })
                    .catch(err => {
                        console.error(err);
                        setIsLoading(false);
                        setHasError(true);
                    });
            }, 400);

            return () => clearTimeout(timer);
        }

        api.get(url)
            .then(resp => {
                setBooks(resp.data || []);
                setIsLoading(false);
            })
            .catch(err => {
                console.error(err);
                setIsLoading(false);
                setHasError(true);
            });
    }, [selectedGenre, selectedSort, input])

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
