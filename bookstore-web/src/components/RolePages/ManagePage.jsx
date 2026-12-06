import { useState } from "react";
import Banner from "../UI/Banner/Banner";
import Filters from "../Catalog/Filters/Filters";
import SummaryAdmin from "./Summary/Admin/SummaryAdmin";
import SummaryOrder from "./Summary/Order/SummaryOrder"
import Table from "../UI/Table/Table";

function ManagePage({topTextBanner, middleTextBanner, bottomTextBanner, childrenBanner, location}){
    const[selectedGenre, setSelectedGenre] = useState(-1)
    const[selectedSort, setSelectedSort] = useState(-1)
    const[inputField, setInputField] = useState('')

    let summary = null
    let table = null

    if(location === "admin"){
        summary = (<SummaryAdmin/>)
        table = (
            <Table 
                selectedGenre={selectedGenre}
                selectedSort={selectedSort}
                inputData={inputField}
                location={location}/>
        )
    }
    else if(location === "order"){
        summary = (<SummaryOrder />)
        table = (
            <Table 
                selectedGenre={selectedGenre}
                selectedSort={selectedSort}
                inputData={inputField}
                location={location}/>
        )
    }
    else{
        table = (
            <Table 
                selectedGenre={selectedGenre}
                selectedSort={selectedSort}
                inputData={inputField}
                location={location}/>
        )
    }

    return(
        <>
            <Banner 
                topText={topTextBanner}
                middleText={middleTextBanner}
                bottomText={bottomTextBanner}
                children={childrenBanner}/>

            {summary ? <div>{summary}</div> : <></>}

            {location === "admin" ? (
                <Filters 
                    hasHeader={false} 
                    inputTitle={"Поиск"} 
                    onGenreChange={setSelectedGenre}
                    onSortChange={setSelectedSort}
                    onInputChange={setInputField}/>
            ) : <></>}

            <div>{table}</div>
        </>
    )
}

export default ManagePage