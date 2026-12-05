import api from "../../../api.js"
import { useEffect, useState } from "react"
import "./Summary.css"
import SummaryBlock from "./SummaryBlock.jsx"

function Summary(){
    const[countBooks, setCountBooks] = useState(0)
    const[countOnHandBooks, setCountOnHandBooks] = useState(0)
    const[countWaitReceipt, setCountWaitReceipt] = useState(0)

    useEffect(()=>{
        api.get("/books/count")
            .then(resp => {
                setCountBooks(resp.data)
            })
            .catch(err => console.error(err))
        api.get("/books/available/count")
            .then(resp => {
                setCountOnHandBooks(resp.data)
            })
            .catch(err => console.error(err))
        api.get("/books/not-available/count")
            .then(resp => {
                setCountWaitReceipt(resp.data)
            })
            .catch(err => console.error(err))
    })

    return(
        <div className="summary">
            <SummaryBlock count={countBooks} content={"Всего книг"}/>
            <SummaryBlock count={countOnHandBooks} content={"В наличии"}/>
            <SummaryBlock count={countWaitReceipt} content={"Ожидают поступления"}/>
        </div>
    )
}

export default Summary