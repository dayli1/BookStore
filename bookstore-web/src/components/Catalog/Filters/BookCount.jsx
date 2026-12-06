import { useEffect, useState } from "react";

import './Filters.css';
import api from "../../../api";

function BookCount(){
    const [count, setCount] = useState(0);
    const [isLoading, setLoading] = useState(true);
    const [hasError, setHasError] = useState(false)
    
    useEffect(() =>{
        api.get('/books/count')
            .then(resp => {
                setCount(resp.data)
                setLoading(false)
                setHasError(false)
            })
            .catch(error => {
                setLoading(false);
                setHasError(true)
            })
    }, []);

    if(isLoading){
        return (<p>Загружается...</p>)
    }

    if(hasError){
        return(<p>... книг</p>)
    }

    return(<p>{count} книг</p>)
}

export default BookCount