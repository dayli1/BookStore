import ErrorBlock from "./ErrorBlock"

function Error403(){
    return(
        <ErrorBlock
            code={"403"}
            title={"Доступ запрещен"}
            hint={"У вас нет прав для просмотра данной страницы."}
            />
    )
}

export default Error403
