import { useParams } from "react-router-dom"
import ManageBookBanner from "./Banner/ManageBookBanner"
import ManageBlock from "./FormBook/ManageBlock"
import "./ManageBook.css"

function ManageBook(){
    const {id}  = useParams()

    if(id == null){
        return(
            <>
                <ManageBookBanner mainText={"Добавить новую книгу"} desc={"Заполните сведения о книге. После публикации, она сразу же появится на витрине."}/>
                <ManageBlock/>
            </>
        )
    }

    return(
        <>
            <ManageBookBanner mainText={"Изменить данные о книге"} desc={"Внесите изменения в поля ввода. После подтверждения, данные мгновенно обновятся в базе."}/>
            <ManageBlock/>
        </>
    )
}

export default ManageBook
