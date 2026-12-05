import { useState, useEffect } from "react"
import api from "../../../api"
import NavigationListCards from "../../Catalog/ListCards/NavigationListCards"
import TableStrokeUser from "./TableStrokeUser"


function TableUser({selectedGenre = "0", selectedSort = "0", inputData = ""}){
    const[currentPage, setCurrentPage] = useState(1)
    const[books, setBooks] = useState(null)
    const[isLoading, setIsLoading] = useState(true)

    useState(()=>{
        api.get('/auth/me')
            .then(response => {
                let user = null
                console.log(response.data)
                user = response.data

                api.get(`/books/all/${user.id}`)
                    .then(resp => {
                        console.log(resp.data)
                        setBooks(resp.data)
                        setIsLoading(false)
                    })
                    .catch(err => {
                        setIsLoading(true)
                        console.error(err)
                    })

            })
            .catch(err => {console.error(err); return;})
    }, [])

//     useEffect(()=>{
//     if(selectedGenre == "-1" && selectedSort.id == 0)
//         return;

//     const sortId = selectedSort?.id || selectedSort || -1; 
//     const genreId = selectedGenre?.id || selectedGenre || -1;

//     api.get(`/books/sorts/${sortId}/${genreId}`)
//         .then(resp => setBooks(resp.data))
//         .catch(err => console.error(err))
// }, [selectedGenre, selectedSort])

// useEffect(() => {
//     const search = inputData.trim();

//     if (!search) return;

//     const timer = setTimeout(() => {
//         api.get(`/books/sorts/input/${encodeURIComponent(search)}`)
//             .then(resp => setBooks(resp.data))
//             .catch(err => console.error(err));
//     }, 400);

//     return () => clearTimeout(timer);
// }, [inputData]);

    if(isLoading){
        return(
            <p>Загрузка...</p>
        )
    }

    const booksPerPage = 10
    const startIndex = (currentPage - 1) * booksPerPage
    const booksToShow = books.slice(startIndex, startIndex + booksPerPage)

    return(
        <>
            <div className="table-wrapper">
                <table className="table">
                    <thead className="table__header">
                        <tr>
                            <th>Название / ISBN</th>
                            <th>Автор</th>
                            <th>Цена</th>
                            <th>Статус</th>
                        </tr>
                    </thead>
                    <tbody className="table__body">

                        {booksToShow.map(book => 
                            <TableStrokeUser book={book}/>
                        )}

                    </tbody>
                </table>
            </div>
            <NavigationListCards 
                books={books} 
                page={currentPage} 
                onPageChange={setCurrentPage} 
                booksToShow={booksToShow}
                startIndex={startIndex}/>
        </>
    )
}

export default TableUser