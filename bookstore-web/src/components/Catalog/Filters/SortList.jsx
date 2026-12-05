import { useEffect, useState } from "react";
import SortItem from "./SortItem";

import './Filters.css';
import api from "../../../api";
import Select from "../../UI/Select/Select";

function SortList({handleSelected = () => {}, initSelected = "-1"}){
    const [sorts, setSorts] = useState([]);

    useEffect(()=>{
        api.get('/sort/all')
            .then(resp => setSorts(resp.data))
            .catch(err => console.error("Ошибка при получении данных", err))
    }, []);

    const onChangeSort = (e) => {
        const selectedId = e.target.value

        if(selectedId === "-1"){
            handleSelected({id: 0, name: "all"})
        }
        else{
            const sortObj = sorts.find(g => g.id.toString() === selectedId);
            handleSelected(sortObj);
        }
    }

    return (
        <Select
            value={initSelected}
            onChange={onChangeSort}>
            <>
                <option value="-1">Сортировка</option>

                {sorts.map(sort => (
                    <SortItem key={sort.id} sortItem={sort} />
                ))}
            </>
        </Select>
    )
}

export default SortList