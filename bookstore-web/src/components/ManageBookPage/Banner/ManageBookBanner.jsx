import "./ManageBookBanner.css"

function ManageBookBanner({mainText, desc}){
    return(
        <div className="manage-book-banner">
            <div className="manage-book-banner__info">
                <p className="manage-book-banner__title-panel">панель администратора</p>
                <p className="manage-book-banner__title-main">{mainText}</p>
                <p className="manage-book-banner__desc">{desc}</p>
            </div>
        </div>
    )
}

export default ManageBookBanner
