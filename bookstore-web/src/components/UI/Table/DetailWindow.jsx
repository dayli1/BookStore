import "./DetailWindow.css"

function DetailWindow({ item }) {
    const author = [item.author?.name, item.author?.surname].filter(Boolean).join(" ")
    const inStock = item.available?.id == 1

    return (
        <div className="detail-wrapper">
            <div className="detail">
                <div className="detail__header">
                    <img
                        alt="Обложка книги"
                        loading="lazy"
                        src={`/api/books/${item.id}/cover`}/>
                    <div className="detail__header-top-info">
                        <p className="detail__title">{item.title}</p>
                        <p className="detail__author">{author || "Автор не указан"}</p>
                        <p className="detail__biography">
                            {item.author?.biography ? item.author.biography : "Биография отсутствует"}
                        </p>
                    </div>
                </div>
                <div className="detail__detail-block">
                    <p><span>Жанр</span><span>{item.genre?.name || "—"}</span></p>
                    <p><span>Год</span><span>{item.year || "—"}</span></p>
                    <p><span>ISBN</span><span>{item.isbn || "—"}</span></p>
                    <p><span>Цена</span><span>{item.price} ₽</span></p>
                    <p>
                        <span>Статус</span>
                        <span className={inStock ? "detail__status" : "detail__status detail__status--soon"}>
                            {item.available?.name || "—"}
                        </span>
                    </p>
                </div>
                <div className="detail__desc">
                    <p>Описание</p>
                    <p>{item.desc || "Описание отсутствует"}</p>
                </div>
            </div>
        </div>
    )
}

export default DetailWindow
