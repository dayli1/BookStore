import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryOrderOpen(){
    const[countOrdersOpen, setCountOrdersOpen] = useState(0)

    useEffect(()=>{
        api.get(`/order/opened/count`)
            .then(response => {
                setCountOrdersOpen(response.data)
            })
            .catch(error => console.error(error))
    }, [])

    return(
        <SummaryBlock count={countOrdersOpen} content={"Заказов в обработке"}/>
    )
}

export default SummaryOrderOpen
