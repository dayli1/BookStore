import ListCards from './ListCards/ListCards'
import StatisticsBanner from './StatisticsBanner/StatisticsBanner'
import Filters from './Filters/Filters'
import { useState } from 'react'
import Banner from '../UI/Banner/Banner'
import "../UI/Banner/Banner.css"

function Catalog(){
    const[selectedGenre, setSelectedGenre] = useState("-1")
    const[selectedSort, setSelectedSort] = useState("-1")
    const[inputField, setInputField] = useState('')

    return(
        <>
            <Banner
                topText={"Независимый книжный магазин"}
                middleText={"Следующая глава\nначинается здесь"}
                bottomText={"Книги, к которым хочется возвращаться.\nВыбирайте истории, идеи и новые точки зрения."}
                children={<RightBlock/>}/>
            <Filters 
                hasHeader={true} 
                inputTitle={"Найти книгу"} 
                onGenreChange={setSelectedGenre}
                onSortChange={setSelectedSort}
                onInputChange={setInputField}/>
            <ListCards 
                selectedGenre={selectedGenre}
                selectedSort={selectedSort}
                input={inputField}/>
            <StatisticsBanner />
        </>
    )
}

function RightBlock(){
    return(
        <div>
            <p className='right__top'>Наша философия</p>
            <p className='right__middle'>Меньше шума.<br/>Больше смысла.</p>
            <p className='right__bottom'>Тщательно отобранные книги<br/>для вашей личной библиотеки.</p>
        </div>
    )
}

export default Catalog