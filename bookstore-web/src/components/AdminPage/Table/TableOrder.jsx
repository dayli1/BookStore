import { useState, useEffect } from "react"
import "./Table.css"
import api from "../../../api"
import NavigationListCards from "../../Catalog/ListCards/NavigationListCards"
import TableStrokeOrder from "./TableStrokeOrder"

function TableOrder({selectedGenre = "0", selectedSort = "0", inputData = ""}){
    const[currentPage, setCurrentPage] = useState(1)
    const[orders, setOrders] = useState(null)
    const[isLoading, setIsLoading] = useState(true)
    const[refreshOrderList, setRefreshOrderList] = useState(false)

    useEffect(()=>{
        api.get('/order/all')
            .then(resp => {
                setOrders(resp.data)
                setIsLoading(false)
            })
            .catch(err => {
                setIsLoading(true)
                console.error(err)
            })
    }, [refreshOrderList])

    const hadnleConfirm = (order) => {
        api.patch(`/order/confirm/${order.id}`)
            .then(response => {
                setRefreshOrderList(!refreshOrderList)
            })
            .catch(error => console.log(error))
    }

    const hadnleCancel = (order) => {
         api.patch(`/order/cancel/${order.id}`)
            .then(response => {
                setRefreshOrderList(!refreshOrderList)
            })
            .catch(error => console.log(error))
    }

    if(isLoading){
        return(
            <p>Загрузка...</p>
        )
    }

    const ordersPerPage = 10
    const startIndex = (currentPage - 1) * ordersPerPage
    const ordersToShow = orders.slice(startIndex, startIndex + ordersPerPage)

    return(
        <>
            <div className="table-wrapper">
                <table className="table">
                    <thead className="table__header">
                        <tr>
                            <th>Книга</th>
                            <th>Пользователь</th>
                            <th>Цена</th>
                            <th>Статус</th>
                            <th>Действия</th>
                        </tr>
                    </thead>
                    <tbody className="table__body">

                        {ordersToShow.map(order => 
                            <TableStrokeOrder 
                                order={order}
                                onConfirm={hadnleConfirm}
                                onCancel={hadnleCancel}/>
                        )}

                    </tbody>
                </table>
            </div>
            <NavigationListCards 
                books={orders} 
                page={currentPage} 
                onPageChange={setCurrentPage} 
                booksToShow={ordersToShow}
                startIndex={startIndex}/>
        </>
    )
}

export default TableOrder