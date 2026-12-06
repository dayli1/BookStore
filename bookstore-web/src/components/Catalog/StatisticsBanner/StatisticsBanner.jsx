import { useEffect, useState } from "react";
import api from "../../../api";

import "./StatisticsBanner.css";
import Banner from "../../UI/Banner/Banner";

function StatisticsBanner(){
    const [booksCount, setBooksCount] = useState('...');
    const [authorsCount, setAuthorsCount] = useState('...');
    const [genresCount, setGenresCount] = useState('...');
    const [usersCount, setUsersCount] = useState('...');

    useEffect(()=>{
        api.get('/books/count')
            .then(resp => setBooksCount(resp.data))
            .catch(err => console.log(err))
        api.get('/authors/count')
            .then(resp => setAuthorsCount(resp.data))
            .catch(err => console.log(err))
        api.get('/genres/count')
            .then(resp => setGenresCount(resp.data))
            .catch(err => console.log(err))
        api.get('/users/count')
            .then(resp => setUsersCount(resp.data))
            .catch(err => console.log(err))
    }, [])

    return(
        <Banner 
                topText={"Наш книжный магазин в цифрах"}
                middleText={"Магазин, которому доверяют."}
                bottomText={"Мы тщательно отбираем каждую книгу,\nчтобы именно вы находили то, что ищете."}
                fontSize="24px"
                children={<RightBlock
                                booksCount={booksCount}
                                authorsCount={authorsCount}
                                genresCount={genresCount}
                                usersCount={usersCount}/>}/>
            
    )
}

function RightBlock({booksCount, authorsCount, genresCount, usersCount}){
    return(
        <div className="statistics-banner__right-block">
            <div className="statistics-banner__right-block-elem">
                <p>{booksCount}</p>
                <p>книг в каталоге</p>
            </div>
            <div className="statistics-banner__right-block-elem">
                <p>{authorsCount}</p>
                <p>авторов</p>
            </div>
            <div className="statistics-banner__right-block-elem">
                <p>{genresCount}</p>
                <p>жанров</p>
            </div>
            <div className="statistics-banner__right-block-elem">
                <p>{usersCount}</p>
                <p>пользователей по всему миру</p>
            </div>
        </div>
    )
}

export default StatisticsBanner