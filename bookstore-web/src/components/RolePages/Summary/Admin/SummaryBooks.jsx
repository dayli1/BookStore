import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryBooks(){
    const[countBooks, setCountBooks] = useState(0)

    useEffect(()=>{
        api.get("/books/count")
            .then(resp => {
                setCountBooks(resp.data)
            })
            .catch(err => console.error(err))
    }, [])

    return(
        <SummaryBlock count={countBooks} content={"Всего книг"}/>
    )
}

export default SummaryBooks
