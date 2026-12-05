import TableUser from "../AdminPage/Table/TableUser";
import Filters from "../Catalog/Filters/Filters"
import Banner from "../UI/Banner/Banner"
import "./BoughtBooks.css"
import { useState } from "react";

function BoughtBooks(){
    const[selectedGenre, setSelectedGenre] = useState("-1")
    const[selectedSort, setSelectedSort] = useState("-1")
    const[inputField, setInputField] = useState('')

    return(
        <>
            <Banner 
                topText={"личный кабинет / моя библиотека"}
                middleText={"Купленные книги"}
                bottomText={"Здесь будут книги после подтверждения администратором."}/>
            <Filters 
                hasHeader={false} 
                inputTitle={"Поиск по каталогу"} 
                onGenreChange={setSelectedGenre}
                onSortChange={setSelectedSort}
                onInputChange={setInputField}/>
            <TableUser />
        </>
    )
}

export default BoughtBooks