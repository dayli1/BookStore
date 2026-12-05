import { useEffect, useState } from "react";
import GenreItem from "./GenreItem";
import api from "../../../api";

import './Filters.css';
import Select from "../../UI/Select/Select";

function GenreList({widthNum = 0, handleSelected = () => {}, initSelected = "-1"}){
    const [genres, setGenres] = useState([]);

    useEffect(()=>{
        api.get('/genres/all')
            .then(response => setGenres(response.data))
            .catch(error => console.error(error))
    }, []);

    const onChangeGenre = (e) => {
        const selectedId = e.target.value

        if(selectedId === "-1"){
            handleSelected({id: 0, name: "all"})
        }
        else{
            const genreObj = genres.find(g => g.id.toString() === selectedId);
            handleSelected(genreObj);
        }
    }
    
    return(
        <Select
            value={initSelected}
            onChange={onChangeGenre}>
            <>
                <option value="-1">Жанр</option>

                {genres.map(genre => (
                    <GenreItem key={genre.id} genreItem={genre} />
                ))}
            </>
        </Select>
    )
}

export default GenreList