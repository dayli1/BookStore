import ErrorBlock from "./ErrorBlock"

function Error404(){
    return(
        <ErrorBlock
            code={"404"}
            title={"Страница не найдена"}
            hint={"Возможно, эта страница была удалена, переименована, или вы ошиблись при вводе адреса. Но не переживайте, лучшие книги все еще ждут вас в каталоге."}/>
    )
}

export default Error404
