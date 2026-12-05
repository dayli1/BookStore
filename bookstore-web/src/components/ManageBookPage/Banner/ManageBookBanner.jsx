import "./ManageBookBanner.css"

function ManageBookBanner({mainText, desc}){
    return(
        <div className="banner">
            <div className="banner__info">
                <p className="banner__title-panel">панель администратора</p>
                <p className="banner__title-main">{mainText}</p>
                <p className="banner__desc">{desc}</p>
            </div>
        </div>
    )
}

export default ManageBookBanner