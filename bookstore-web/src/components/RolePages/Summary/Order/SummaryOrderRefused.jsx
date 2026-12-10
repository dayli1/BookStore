import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryOrderRefused(){
    const[countOrdersRefused, setCountOrdersRefused] = useState(0)

    useEffect(()=>{
        api.get(`/order/refused/count`)
            .then(response => {
                setCountOrdersRefused(response.data)
            })
            .catch(error => console.error(error))
    }, [])

    return(
        <SummaryBlock count={countOrdersRefused} content={"Отказанных заказов"}/>
    )
}

export default SummaryOrderRefused
