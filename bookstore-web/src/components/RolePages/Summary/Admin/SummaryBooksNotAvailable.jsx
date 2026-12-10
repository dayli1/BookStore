import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryBooksNotAvailable(){
    const[countWaitReceipt, setCountWaitReceipt] = useState(0)

    useEffect(()=>{
        api.get("/books/not-available/count")
            .then(resp => {
                setCountWaitReceipt(resp.data)
            })
            .catch(err => console.error(err))
    }, [])

    return(
        <SummaryBlock count={countWaitReceipt} content={"Ожидают поступления"}/>
    )
}

export default SummaryBooksNotAvailable
