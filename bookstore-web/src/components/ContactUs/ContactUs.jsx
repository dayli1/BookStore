import "./ContactUs.css"
import pinIcon from "../../assets/pin.svg";
import emailIcon from "../../assets/email.svg";
import phoneIcon from "../../assets/phone.svg";
import clockIcon from "../../assets/clock.svg";

function ContactUs(){
    return(
        <div className="contact-us">
            <div className="contact-us__info">
                <p className="info__title">Свяжитесь с нами</p>
                <p className="info__hint">Есть вопросы по заказу или хотите порекомендовать книгу? Мы всегда на связи.</p>
                <div className="info__contact-list">
                    <ContactItem 
                        imgPath={pinIcon}
                        text={"г. Муром, ул. Орловская, д. 25Б"}/>
                    <ContactItem 
                        imgPath={emailIcon}
                        text={"hello@knigolist.ru"}/>
                    <ContactItem 
                        imgPath={phoneIcon}
                        text={"+7 (999) 123-45-67"}/>
                    <ContactItem 
                        imgPath={clockIcon}
                        text={"Ежедневно с 10:00 до 21:00"}/>
                </div>
                <a href="https://github.com/dayli1/BookStore" className="info__github">GitHub проекта</a>
            </div>
            <iframe className="info__map" src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d921.8998304753802!2d42.060435611643655!3d55.551361948629385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sru!2sru!4v1796394201800!5m2!1sru!2sru" allowfullscreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
        </div>
    )
}

function ContactItem({imgPath, text}){
    return (
        <div className="info__contact-list-item">
            <img className="info__contact-list-item-img" src={imgPath}/>
            <p className="info__contact-list-item-text">{text}</p>
        </div>
    )
}

export default ContactUs