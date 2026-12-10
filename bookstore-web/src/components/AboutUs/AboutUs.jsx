import "./AboutUs.css"
import bookStoreImg from "../../assets/bookstore.png"

function AboutUs(){
    return(
        <div className="about-us">
            <p className="about-us__title">Книги. Ничего лишнего.</p>
            <div className="about-us__details">
                <p>«Книголист» — это независимый книжный магазин. Мы верим, что хорошая книга способна изменить взгляд на мир.</p>
                <p>Вместо алгоритмов и рейтингов наши полки наполняют живые люди, которые любят читать так же сильно, как и вы.</p>
            </div>
            <div className="about-us__img-container"><img className="about-us__image" src={bookStoreImg}/></div>
        </div>
    )
}

export default AboutUs
