import "./Info.css"

function Info(){
    return(
        <div className="info">
            <p className="info__title-main">Как это работает</p>
            <div>
                <p className="info__title-sub">01 / Заполните данные</p>
                <p className="info__content">Укажите точное название, автора, жанр и цену. Проверьте уникальность ISBN, чтобы избежать дубликатов.</p>
            </div>
            <div>
                <p className="info__title-sub">02 / Загрузите обложку</p>
                <p className="info__content">Рекомендуемый размер изображения — 384×576 px. Если обложки нет, оставьте поле пустым - будет заглушка.</p>
            </div>
            <div>
                <p className="info__title-sub">03 / Опубликуйте</p>
                <p className="info__content">Ваша книга появится в каталоге сразу после нажатия кнопки "Опубликовать книгу".</p>
            </div>  
        </div>
    )
}

export default Info