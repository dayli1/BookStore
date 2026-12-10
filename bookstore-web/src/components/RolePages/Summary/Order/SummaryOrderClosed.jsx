import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryOrderClosed(){
    const[countOrdersClosed, setCountOrdersClosed] = useState(0)

    useEffect(()=>{
        api.get(`/order/closed/count`)
            .then(response => {
                setCountOrdersClosed(response.data)
            })
            .catch(error => console.error(error))
    }, [])

    return(
        <SummaryBlock count={countOrdersClosed} content={"Закрытых заказов"}/>
    )
}

export default SummaryOrderClosed
