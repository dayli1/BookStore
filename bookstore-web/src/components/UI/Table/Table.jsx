import { useState, useEffect } from "react"
import api from "../../../api"
import NavigationListCards from "../../Catalog/ListCards/NavigationListCards"
import ErrorLoading from "../../Error/ErrorLoading"
import TableStrokeOrder from "../Table/TableStrokeOrder"
import TableStrokeAdmin from "../Table/TableStrokeAdmin"
import TableStrokeUser from "../Table/TableStrokeUser"

import "./Table.css"

function Table({selectedGenre = "0", selectedSort = "0", inputData = "", location}){
    const[currentPage, setCurrentPage] = useState(1)
    const[items, setItems] = useState([])
    const[isLoading, setIsLoading] = useState(true)
    const[hasError, setHasError] = useState(false)
    const[refreshOrderList, setRefreshOrderList] = useState(false)
    
    let tableHeader = null;

    useEffect(()=>{
        if(location !== "order") return;
        api.get('/order/all')
            .then(resp => {
                setItems(resp.data)
                setIsLoading(false)
            })
            .catch(err => {
                setIsLoading(true)
                console.error(err)
            })
    }, [refreshOrderList])

    useEffect(()=>{
        if(location === "admin"){
            api.get('/books/all')
                .then(response => {
                    setItems(response.data)
                    setIsLoading(false)
                })
                .catch(error => {
                    console.error(error)
                    setHasError(true)
                })
        }
        else if(location === "order"){
            api.get('/order/all')
                .then(response => {
                    setItems(response.data)
                    setIsLoading(false)
                })
                .catch(error => {
                    setHasError(true)
                    console.error(error)
                })
        }
        else{
            api.get('/auth/me')
                .then(response => {
                    let user = null
                    console.log(response.data)
                    user = response.data

                    api.get(`/order/all/${user.id}`)
                        .then(response => {
                            console.log(response.data)
                            setItems(response.data)
                            setIsLoading(false)
                        })
                        .catch(error => {
                            setHasError(true)
                            console.error(error)
                        })
                })
                .catch(error => {console.error(error); return;})
        }
    }, [])

    // Обработка сортировок
    useEffect(()=>{
        if (location !== "admin") return;
        if (location === "order") return;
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

    // Обработка инпута
    useEffect(() => {
        if (location !== "admin") return;
        if (location === "order") return;
        const search = inputData.trim();

        if (!search) {
            setHasError(false);
            api.get('/books/all')
                .then(resp => setItems(resp.data))
                .catch(err => setHasError(true));
            return;
        }

        setHasError(false);

        const timer = setTimeout(() => {
            api.get(`/books/sorts/input/${encodeURIComponent(search)}`)
                .then(resp => setItems(resp.data))
                .catch(err => {
                    console.error(err);
                    setHasError(true);
                });
        }, 400);

        return () => clearTimeout(timer);
    }, [inputData, location]);

    if(isLoading && !hasError){
        return(
            <p>Загрузка...</p>
        )
    }

    if(hasError){
        return(<ErrorLoading/>)
    }

    const itemsPerPage = 10
    const startIndex = (currentPage - 1) * itemsPerPage
    const itemsToShow = items.slice(startIndex, startIndex + itemsPerPage)

    let rowsToRender = null;

    if (location === "admin") {
        rowsToRender = itemsToShow.map(item => <TableStrokeAdmin item={item} key={item.id} />);
        tableHeader = (
            <tr>
                <th>Название / ISBN</th>
                <th>Автор</th>
                <th>Цена</th>
                <th>Статус</th>
                <th>Действия</th>
            </tr>
        )
    } else if (location === "order") {
        rowsToRender = itemsToShow.map(order => <TableStrokeOrder order={order} onRefreshList={setRefreshOrderList} key={order.id} />);
        tableHeader = (
            <tr>
                <th>Книга</th>
                <th>Пользователь</th>
                <th>Цена</th>
                <th>Статус</th>
                <th>Действия</th>
            </tr>
        )
    } else {
        rowsToRender = itemsToShow.map(order => <TableStrokeUser order={order} key={order.id} />);
        tableHeader = (
            <tr>
                <th>Название / ISBN</th>
                <th>Автор</th>
                <th>Цена</th>
                <th>Статус</th>
            </tr>
        )
    }

    return(
        <>
            <div className="table-wrapper">
                <table className="table">
                    <thead className="table__header">
                        {tableHeader}
                    </thead>
                    <tbody className="table__body">
                        {rowsToRender}
                    </tbody>
                </table>
            </div>
            <NavigationListCards 
                books={items} 
                page={currentPage} 
                onPageChange={setCurrentPage} 
                booksToShow={itemsToShow}
                startIndex={startIndex}
                itemLabel={location === "order" ? "заказов" : "книг"}/>
        </>
    )
}

export default Table