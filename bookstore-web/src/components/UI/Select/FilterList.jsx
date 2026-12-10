import { useEffect, useState } from "react";
import SortItem from "../../Catalog/Filters/SortItem"
import GenreItem from "../../Catalog/Filters/GenreItem"
import Select from "./Select";
import api from "../../../api";

import './Select.css';

function FilterList({onSelect=()=>{}, startSelected = "-1", type, title}){
    const[filter, setFilter] = useState([])

    useEffect(()=>{
        let requestString = ""
        if(type == "genre"){
            requestString = "/genres/all"
        }
        else if(type == "sort"){
            requestString = "/sort/all"
        }

        api.get(requestString)
                .then(response => setFilter(response.data))
                .catch(error => console.error(error))
    }, [])

    const onSelection = (e) => {
        const selectedId = e.target.value

        if(selectedId === "-1"){
            onSelect({id: -1, name: "all"})
        }
        else{
            const obj = filter.find(x => x.id.toString() === selectedId);
            if(obj) onSelect(obj);
        }
    }

    return (
        <Select
            value={startSelected}
            onChange={onSelection}>
            <option value="-1">{title}</option>

            {filter.map(fil => (
                type === "genre"
                    ? <GenreItem key={fil.id} genreItem={fil} />
                    : <SortItem key={fil.id} sortItem={fil} />
            ))}
        </Select>
    );
}

export default FilterList
