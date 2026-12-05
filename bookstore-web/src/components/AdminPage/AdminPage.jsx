import { useNavigate } from "react-router-dom"
import Summary from "./Summary/Summary";
import { useState } from "react";
import Filters from "../Catalog/Filters/Filters"
import Table from "./Table/Table";
import Banner from "../UI/Banner/Banner";
import Button from "../UI/Button/Button";
import SummaryOrder from "./Summary/SummaryOrder";
import TableOrder from "./Table/TableOrder";

function AdminPage({isOrderPage = false, topTextBanner, middleTextBanner, bottomTextBanner, childrenBanner}){
    const navigate = useNavigate()
    const[selectedGenre, setSelectedGenre] = useState("-1")
    const[selectedSort, setSelectedSort] = useState("-1")
    const[inputField, setInputField] = useState('')

    return(
        <>
            <Banner 
                topText={topTextBanner}
                middleText={middleTextBanner}
                bottomText={bottomTextBanner}
                children={childrenBanner}/>
            {isOrderPage ? <SummaryOrder /> : <Summary />}
            {isOrderPage ? <></>: <Filters 
                hasHeader={false} 
                inputTitle={"Поиск по каталогу"} 
                onGenreChange={setSelectedGenre}
                onSortChange={setSelectedSort}
                onInputChange={setInputField}/>}
            {isOrderPage ? <TableOrder 
                                selectedGenre={selectedGenre}
                                selectedSort={selectedSort}
                                inputData={inputField}/> 
                            : <Table 
                                selectedGenre={selectedGenre}
                                selectedSort={selectedSort}
                                inputData={inputField}/>}
            
        </>
    )
}

export default AdminPage