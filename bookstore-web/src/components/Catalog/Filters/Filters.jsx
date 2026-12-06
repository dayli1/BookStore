import BookCount from "./BookCount"
import { useState } from "react";
import Button from "../../UI/Button/Button";
import FilterList from "../../UI/Select/FilterList";

import './Filters.css';

function Filters({hasHeader, inputTitle, onGenreChange, onSortChange, onInputChange}){
    const[selectedGenre, setSelectedGenre] = useState("-1")
    const[selectedSort, setSelectedSort] = useState("-1")
    const[inputData, setInputData] = useState('')

    const handleSelectedGenre = (genreObj) =>{
        const id = genreObj?.id ?? -1
        setSelectedGenre(id.toString())
        onGenreChange(id)
    }

    const handleSelectedSort = (sortObj) =>{
        const id = sortObj?.id ?? -1
        setSelectedSort(id.toString())
        onSortChange(id)
    }

    const handleInput = (input) => {
        setInputData(input.target.value)
        onInputChange(input.target.value)
    }

    const handleCancel = () => {
        setSelectedGenre("-1")
        setSelectedSort("-1")
        setInputData('')

        onSortChange(-1)
        onGenreChange(-1)
        onInputChange('')
    }

    return(
        <div className="filters">
            {hasHeader ? <div className="filters__header">
                <p className="filters__header-title">Книжная полка</p>
                <div className="filters__header-counter"><BookCount /></div>
            </div>: <></>}
            
            <div className="filters__content">
                <div className="filters__content-input">
                    <p>{inputTitle}</p>
                    <input 
                        value={inputData}
                        onChange={handleInput}
                        placeholder="Название, автор или ISBN" />
                </div>
                <ItemFilter 
                    title={"Жанр"}
                    content={<FilterList 
                                onSelect={handleSelectedGenre}
                                startSelected={selectedGenre}
                                type="genre"
                                title="Все жанры"/>}/>
                <ItemFilter 
                    title={"Сортировка"}
                    content={<FilterList 
                                onSelect={handleSelectedSort}
                                startSelected={selectedSort}
                                type="sort"
                                title="Все сортировки"/>}/>
                <Button
                    variant="white"
                    onClick={handleCancel}
                    children={"Сбросить"}/>
            </div>
        </div>
    )
}
    
function ItemFilter({title, content}){
    return(
        <div className="filters__content-item-filter">
            <p>{title}</p>
            {content}
        </div>
    )
}

export default Filters