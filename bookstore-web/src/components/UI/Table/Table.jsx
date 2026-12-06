import { useState, useEffect } from "react"
import api from "../../../api"
import NavigationListCards from "../../Catalog/ListCards/NavigationListCards"
import ErrorLoading from "../../Error/ErrorLoading"
import TableStrokeOrder from "../Table/TableStrokeOrder"
import TableStrokeAdmin from "../Table/TableStrokeAdmin"
import TableStrokeUser from "../Table/TableStrokeUser"

import "./Table.css"

function Table({selectedGenre = "-1", selectedSort = "-1", inputData = "", location}){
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
                setHasError(false)
            })
            .catch(err => {
                setIsLoading(true)
                setHasError(true)
                console.error(err)
            })
    }, [refreshOrderList])

    useEffect(()=>{
        if(location === "admin"){
            return;
        }
        else if(location === "order" && !items){
            api.get('/order/all')
                .then(response => {
                    setItems(response.data)
                    setIsLoading(false)
                    setHasError(false)
                })
                .catch(error => {
                    setIsLoading(true)
                    setHasError(true)
                    console.error(error)
                })
        }
        else{
            api.get('/auth/me')
                .then(response => {
                    const user = response.data

                    api.get(`/order/all/${user.id}`)
                        .then(response => {
                            setItems(response.data)
                            setIsLoading(false)
                            setHasError(false)
                        })
                        .catch(error => {
                            setIsLoading(true)
                            setHasError(true)
                            console.error(error)
                        })
                })
                .catch(error => console.error(error))
        }
    }, [])

    // Фильтр жанра/сортировки/поиска
    useEffect(() => {
        if (location !== "admin") return;

        const genreId = selectedGenre?.id ?? selectedGenre;
        const sortId = selectedSort?.id ?? selectedSort;
        const search = inputData.trim();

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
                        setItems(resp.data || []);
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
                setItems(resp.data || []);
                setIsLoading(false);
            })
            .catch(err => {
                console.error(err);
                setIsLoading(false);
                setHasError(true);
            });
    }, [selectedGenre, selectedSort, inputData, location]);

    if(isLoading && !hasError){
        return(<p>Загрузка...</p>)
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
