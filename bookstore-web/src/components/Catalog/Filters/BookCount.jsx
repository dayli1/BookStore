import { useEffect, useState } from "react";

import './Filters.css';
import api from "../../../api";

function BookCount(){
    const [count, setCount] = useState(0);
    const [isLoading, setLoading] = useState(true);
    
    useEffect(() =>{
        api.get('/books/count')
            .then(resp => {
                setCount(resp.data)
                setLoading(false)
            })
            .catch(error => {
                setLoading(false);
                return (<p>...</p>)
            })
    }, []);

    if(isLoading){
        return (<p>Загружается...</p>)
    }

    return(<p>{count} книг</p>)
}

export default BookCount