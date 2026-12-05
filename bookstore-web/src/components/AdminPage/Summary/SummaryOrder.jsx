import api from "../../../api.js"
import { useEffect, useState } from "react"
import "./Summary.css"
import SummaryBlock from "./SummaryBlock.jsx"

function SummaryOrder(){
    const[countOrders, setCountOrders] = useState(0)

    useEffect(()=>{
        api.get("/order/count")
            .then(resp => { 
                setCountOrders(resp.data)
            })
            .catch(err => console.error(err))
    })

    return(
        <div className="summary">
            <SummaryBlock count={countOrders} content={"Всего заказов"}/>
        </div>
    )
}

export default SummaryOrder