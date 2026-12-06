import api from "../../../../api.js"
import { useEffect, useState } from "react"
import "../Summary.css"
import SummaryBlock from "../SummaryBlock.jsx"

function SummaryBooksAvailable(){
    const[countOnHandBooks, setCountOnHandBooks] = useState(0)

    useEffect(()=>{
        api.get("/books/available/count")
            .then(resp => {
                setCountOnHandBooks(resp.data)
            })
            .catch(err => console.error(err))
    }, [])

    return(
        <SummaryBlock count={countOnHandBooks} content={"Всего книг"}/>
    )
}

export default SummaryBooksAvailable